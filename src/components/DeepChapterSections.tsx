"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Highlight, themes } from "prism-react-renderer";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Eye,
  Info,
  ShieldAlert,
  Terminal,
  Wrench,
  BookMarked,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type {
  CodeLang,
  CodeMode,
  DeepAdvancedDive,
  DeepExpressionItem,
  DeepMicroStep,
  DeepNaiveExample,
  DeepPracticePrompt,
  DeepPrimer,
  DeepSymbolWarning,
  DeepTrapItem,
} from "@/types/content";
import { RichText } from "./RichText";
import { PracticeLoopBar } from "./PracticeLoopBar";
import { AiTeacherPromptCard } from "./AiTeacherPromptCard";

function CodeWithOutput({
  code,
  langKey,
  output,
  label,
}: {
  code: string;
  langKey: CodeLang;
  output?: string;
  label?: string;
}) {
  const { lang, theme } = useApp();
  const [copied, setCopied] = useState(false);
  const prismLang =
    langKey === "csharp"
      ? "csharp"
      : langKey === "rust"
        ? "rust"
        : langKey === "python"
          ? "python"
          : langKey === "go"
            ? "go"
            : langKey === "typescript"
              ? "typescript"
              : langKey === "yaml"
                ? "yaml"
                : langKey === "sql"
                  ? "sql"
                  : langKey === "bash" || langKey === "hcl"
                    ? "bash"
                    : "c";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#1e1e1e] dark:bg-[#1a1a1a] text-xs sm:text-[13px]">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-slate-400">
        <span className="truncate">{label ?? langKey.toUpperCase()}</span>
        <div className="flex shrink-0 items-center gap-2">
          {label && <span className="text-slate-500">{langKey.toUpperCase()}</span>}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? (lang === "bn" ? "কপি হয়েছে" : "Copied") : (lang === "bn" ? "কোড কপি করো" : "Copy code")}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold normal-case tracking-normal transition cursor-pointer ${
              copied
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                : "border-slate-700/80 bg-slate-800/70 text-slate-300 hover:border-slate-500 hover:text-white"
            }`}
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? (lang === "bn" ? "কপি ✓" : "Copied ✓") : (lang === "bn" ? "কপি" : "Copy")}</span>
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <Highlight theme={theme === "dark" ? themes.nightOwl : themes.vsDark} code={code} language={prismLang}>
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={{ ...style, backgroundColor: "transparent" }} className="m-0 p-3.5 leading-relaxed font-mono-code">
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  <span className="table-cell select-none pr-3 text-right text-slate-600">{i + 1}</span>
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>
      {output && (
        <div className="border-t border-slate-800 bg-black/50 px-3.5 py-2.5 font-mono-code text-[11px] text-emerald-300 whitespace-pre-wrap">
          <div className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400">
            <Terminal className="h-3 w-3 text-emerald-400" /> Output
          </div>
          {output}
        </div>
      )}
    </div>
  );
}

export function LevelPill({ level, text }: { level: "start" | "core" | "senior"; text: string }) {
  const cls =
    level === "start"
      ? "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-300"
      : level === "core"
      ? "border-blue-500/25 bg-blue-500/[0.08] text-blue-700 dark:text-blue-300"
      : "border-violet-500/25 bg-violet-500/[0.08] text-violet-700 dark:text-violet-300";
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-[0.08em] ${cls}`}>
      {text}
    </span>
  );
}

export function PrimerBox({ primer }: { primer: DeepPrimer }) {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <section id="sec-primer" className="scroll-mt-24 overflow-hidden rounded-xl border border-cyan-500/30 bg-cyan-500/[0.04]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-cyan-500/[0.08] cursor-pointer"
      >
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <LevelPill level="start" text="PRE-FLIGHT PRIMER" />
            <span className="inline-flex items-center rounded-md border border-cyan-500/25 bg-[var(--surface-alt)] px-2 py-0.5 text-[12px] font-medium text-[var(--text-muted)]">
              {open
                ? lang === "bn"
                  ? `${primer.terms.length}টি পরিভাষা · লুকাও`
                  : `${primer.terms.length} key terms · Collapse`
                : lang === "bn"
                  ? `${primer.terms.length}টি মূল পরিভাষা · খুলতে ক্লিক করো`
                  : `${primer.terms.length} key terms · Expand`}
            </span>
          </div>
          <h2 className="flex items-center gap-2 text-[20px] sm:text-[22px] font-bold leading-snug text-[var(--text)]">
            <Info className="h-5 w-5 shrink-0 text-cyan-500" />
            <RichText text={primer.title[lang]} />
          </h2>
        </div>
        {open ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-cyan-500" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-cyan-500" />
        )}
      </button>

      {open && (
        <div className="border-t border-cyan-500/20 p-5 space-y-4">
          <p className="text-[calc(15.5px*var(--reader-scale))] sm:text-[calc(16px*var(--reader-scale))] leading-[1.8] text-[var(--text-muted)]">
            <RichText text={primer.intro[lang]} />
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {primer.terms.map((t, i) => (
              <div key={i} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] leading-[1.7]">
                <span className="font-mono-code font-semibold text-cyan-700 dark:text-cyan-300"><RichText text={t.term} />:</span>{" "}
                <span className="text-[var(--text-muted)]"><RichText text={t.meaning[lang]} /></span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function NaiveExampleSection({ data }: { data: DeepNaiveExample }) {
  const { lang } = useApp();
  return (
    <section id="sec-naive" className="scroll-mt-24 space-y-4">
      <div className="space-y-1.5">
        <LevelPill level="start" text="00 · START HERE" />
        <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]"><RichText text={data.heading[lang]} /></h2>
      </div>
      <p className="text-[calc(15.5px*var(--reader-scale))] sm:text-[calc(16px*var(--reader-scale))] leading-[1.8] text-[var(--text-muted)]">
        <RichText text={data.intro[lang]} />
      </p>
      <CodeWithOutput code={data.code} langKey={data.lang} output={data.output} label={lang === "bn" ? "প্রথমে যা ভুল হয় (Naive Attempt)" : "Naive First Attempt"} />
      <div className="rounded-xl border border-rose-500/30 bg-rose-500/[0.05] p-4 sm:p-5 space-y-2">
        <div className="text-[13.5px] font-semibold text-rose-600 dark:text-rose-400">
          {lang === "bn" ? "কেন এটি কাজ করল না?" : "Why Did This Fail?"}
        </div>
        <ul className="list-disc pl-5 space-y-1.5 text-[calc(15px*var(--reader-scale))] leading-[1.78] text-[var(--text-muted)]">
          {data.whyItFailed.map((w, i) => (
            <li key={i}><RichText text={w[lang]} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MicroStepsSection({
  steps,
  warning,
}: {
  steps: DeepMicroStep[];
  warning?: DeepSymbolWarning;
}) {
  const { lang } = useApp();
  return (
    <section id="sec-steps" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <LevelPill level="start" text="01 · MICRO-STEPS" />
        <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
          {lang === "bn" ? "একদম ছোট ছোট ধাপে মূল ধারণা" : "Step-by-Step Building Blocks"}
        </h2>
      </div>

      <div className="space-y-6">
        {steps.map((s, idx) => (
          <div key={idx} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold leading-snug flex items-center gap-2.5 text-[var(--text)]">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {idx + 1}
              </span>
              <RichText text={s.stepTitle[lang]} />
            </h3>
            <p className="text-[calc(15.5px*var(--reader-scale))] sm:text-[calc(16px*var(--reader-scale))] leading-[1.8] text-[var(--text-muted)]">
              <RichText text={s.explain[lang]} />
            </p>
            <CodeWithOutput code={s.code} langKey={s.lang} output={s.output} />
            <div className="rounded-lg bg-[var(--surface-alt)] px-4 py-3 space-y-1.5">
              <div className="text-[12.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                {lang === "bn" ? "কোড ব্যাখ্যা (Example Explained)" : "Example Explained"}
              </div>
              <ul className="list-disc pl-4 space-y-1 text-[calc(14.5px*var(--reader-scale))] leading-[1.75] text-[var(--text-muted)]">
                {s.breakdown.map((b, bi) => (
                  <li key={bi}><RichText text={b[lang]} /></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {warning && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.06] p-5 space-y-3">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <RichText text={warning.title[lang]} />
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {warning.items.map((it, i) => (
              <div key={i} className="rounded-lg border border-amber-500/25 bg-[var(--surface)] p-3 text-[13.5px] space-y-1">
                <code className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-code font-semibold text-amber-700 dark:text-amber-300">
                  {it.symbol}
                </code>
                <div className="font-semibold text-[var(--text)]"><RichText text={it.context[lang]} /></div>
                <div className="leading-[1.65] text-[var(--text-muted)]"><RichText text={it.meaning[lang]} /></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function ExpressionInspector({ items }: { items: DeepExpressionItem[] }) {
  const { lang } = useApp();
  const [selected, setSelected] = useState(0);
  const curr = items[selected];

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        <Code2 className="h-4 w-4" />
        {lang === "bn" ? "Expression Inspector — ক্লিক করে অর্থ দেখো" : "Expression Inspector — Click to Inspect"}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((it, idx) => (
          <button
            type="button"
            key={it.expr}
            onClick={() => setSelected(idx)}
            className={`rounded-lg border px-3 py-1.5 font-mono-code text-xs font-bold transition cursor-pointer ${
              selected === idx
                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-blue-500/60"
            }`}
          >
            {it.expr}
          </button>
        ))}
      </div>
      <div className="grid gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 text-xs sm:grid-cols-3">
        <div>
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Type</div>
          <div className="mt-0.5 font-mono-code font-bold text-blue-600 dark:text-blue-400">{curr.type}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Evaluates To</div>
          <div className="mt-0.5 font-mono-code font-bold text-emerald-600 dark:text-emerald-400">{curr.value}</div>
        </div>
        <div className="sm:col-span-3 pt-1.5 border-t border-[var(--border)] leading-relaxed text-[var(--text)]">
          <RichText text={curr.explanation[lang]} />
        </div>
      </div>
    </div>
  );
}

export function TrapsSection({ traps }: { traps: DeepTrapItem[] }) {
  const { lang, recordActiveRep } = useApp();
  const [expanded, setExpanded] = useState<Set<number>>(() => new Set([0]));
  const [revealedFixes, setRevealedFixes] = useState<Set<number>>(() => new Set());
  const [guessedCause, setGuessedCause] = useState<Record<number, DeepTrapItem["severity"]>>({});

  const allExpanded = traps.length > 0 && expanded.size >= traps.length;

  const toggleTrap = (idx: number) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const revealFix = (idx: number) => {
    if (!revealedFixes.has(idx)) {
      recordActiveRep("error");
    }
    setRevealedFixes((prev) => new Set(prev).add(idx));
  };

  const handleGuessCause = (idx: number, choice: DeepTrapItem["severity"]) => {
    setGuessedCause((prev) => ({ ...prev, [idx]: choice }));
    revealFix(idx);
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpanded(new Set());
    } else {
      setExpanded(new Set(traps.map((_, idx) => idx)));
    }
  };

  const sevBadge = (s: DeepTrapItem["severity"]) => {
    if (s === "security") return "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300";
    if (s === "crash") return "bg-rose-500/15 text-rose-600 dark:text-rose-300";
    if (s === "perf") return "bg-amber-500/15 text-amber-600 dark:text-amber-300";
    return "bg-blue-500/15 text-blue-600 dark:text-blue-300";
  };

  return (
    <section id="sec-traps" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1.5">
          <LevelPill level="senior" text="04 · ERRORS & TRAPS" />
          <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
            {lang === "bn" ? "আসল কম্পাইলার এরর ও প্রোডাকশন ফাঁদ" : "Real Compiler Errors & Production Traps"}
          </h2>
        </div>

        {traps.length > 1 && (
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] font-semibold text-[var(--text)] transition hover:border-emerald-500 cursor-pointer"
          >
            {allExpanded
              ? lang === "bn"
                ? "সব বন্ধ করো"
                : "Collapse All"
              : lang === "bn"
                ? `সব দেখো (${traps.length})`
                : `Expand All (${traps.length})`}
          </button>
        )}
      </div>

      <div className="space-y-3">
        {traps.map((t, i) => {
          const isOpen = expanded.has(i);
          return (
            <div key={i} className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleTrap(i)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-5 text-left transition hover:bg-[var(--surface-alt)]/70 cursor-pointer"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-rose-500/10 font-mono-code text-[11.5px] font-bold text-rose-600 dark:text-rose-400">
                    #{i + 1}
                  </span>
                  <ShieldAlert className="h-4 w-4 shrink-0 text-rose-500" />
                  <span className="text-[15px] sm:text-[16px] font-semibold text-[var(--text)]">
                    <RichText text={t.title[lang]} />
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={`rounded-md px-2 py-0.5 font-mono-code text-[10.5px] font-semibold uppercase ${sevBadge(t.severity)}`}>
                    {t.severity}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-[var(--border)] p-4 sm:p-5 space-y-3.5">
                  {!revealedFixes.has(i) ? (
                    <div className="space-y-3">
                      <CodeWithOutput code={t.incorrectCode} langKey={t.lang} output={t.errorOutput} label="✗ Broken Code — Diagnose First!" />
                      <div className="rounded-xl border border-[var(--brand)]/30 bg-[var(--tp-cream)] p-4 space-y-2.5">
                        <p className="text-[13px] font-bold text-[var(--text)]">
                          {lang === "bn"
                            ? "সমাধান দেখার আগে অনুমান করো — এটা কোন ধরনের এরর / ফাঁদ?"
                            : "Before peeking — what failure pattern is this?"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {(
                            [
                              { id: "compile-error", bn: "কম্পাইল / সিনট্যাক্স", en: "Compile / Syntax" },
                              { id: "crash", bn: "ক্র্যাশ / রানটাইম", en: "Crash / Runtime" },
                              { id: "security", bn: "সিকিউরিটি", en: "Security" },
                              { id: "perf", bn: "পারফরম্যান্স / স্কেল", en: "Performance / Scale" },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleGuessCause(i, opt.id)}
                              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text)] transition hover:border-[var(--brand)] hover:bg-[var(--brand-soft)] cursor-pointer"
                            >
                              {opt[lang]}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => revealFix(i)}
                            className="rounded-lg px-2.5 py-1.5 text-[12px] font-semibold text-[var(--text-muted)] underline hover:text-[var(--text)] cursor-pointer"
                          >
                            {lang === "bn" ? "সরাসরি ফিক্স দেখাও" : "Skip & reveal fix"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {guessedCause[i] && (
                        <div
                          className={`rounded-lg px-3.5 py-2 text-[12.5px] font-semibold ${
                            guessedCause[i] === t.severity
                              ? "bg-[var(--brand-soft)] text-[var(--brand)] dark:bg-[#1d311f] dark:text-[var(--brand)]"
                              : "bg-amber-500/12 text-amber-800 dark:text-amber-300"
                          }`}
                        >
                          {guessedCause[i] === t.severity
                            ? lang === "bn"
                              ? "দারুণ! ঠিক ধরেছো — Error Pattern Recognition +1 রেপ।"
                              : "Spot on! You recognized the pattern — Error Pattern Rep +1."
                            : lang === "bn"
                              ? `আসল ক্যাটাগরি: ${t.severity} — ঠিক আছে, এভাবে ৫০ বার দেখলেই ২ সেকেন্ডে ধরবে!`
                              : `Actual pattern: ${t.severity} — spotting it once trains instant recognition next time!`}
                        </div>
                      )}
                      <div className="grid gap-3 lg:grid-cols-2">
                        <CodeWithOutput code={t.incorrectCode} langKey={t.lang} output={t.errorOutput} label="✗ Incorrect" />
                        <CodeWithOutput code={t.correctCode} langKey={t.lang} label="✓ Correct" />
                      </div>
                      <p className="rounded-lg bg-[var(--surface-alt)] px-4 py-3 text-[calc(14.5px*var(--reader-scale))] leading-[1.78] text-[var(--text-muted)]">
                        <RichText text={t.explanation[lang]} />
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function AdvancedDiveSection({ dive }: { dive: DeepAdvancedDive }) {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <section id="sec-advanced" className="scroll-mt-24 overflow-hidden rounded-xl border border-violet-500/30 bg-violet-500/[0.04]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((x) => !x)}
        className="flex w-full items-center justify-between gap-3 p-5 text-left transition hover:bg-violet-500/[0.08] cursor-pointer"
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <LevelPill level="senior" text="05 · SENIOR DEEP DIVE" />
            <span className="text-[12.5px] font-medium text-[var(--text-muted)]">
              {lang === "bn"
                ? `${dive.blocks.length}টি প্রিন্সিপাল টপিক · প্রোডাকশন চেকলিস্ট`
                : `${dive.blocks.length} Principal topics · Production Checklist`}
            </span>
          </div>
          <h2 className="text-[20px] sm:text-[22px] font-bold leading-snug text-[var(--text)]"><RichText text={dive.heading[lang]} /></h2>
        </div>
        {open ? <ChevronUp className="h-5 w-5 shrink-0 text-violet-500" /> : <ChevronDown className="h-5 w-5 shrink-0 text-violet-500" />}
      </button>

      {open && (
        <div className="border-t border-violet-500/20 p-5 space-y-5">
          <p className="text-[calc(15.5px*var(--reader-scale))] sm:text-[calc(16px*var(--reader-scale))] leading-[1.8] text-[var(--text-muted)]">
            <RichText text={dive.intro[lang]} />
          </p>
          <div className="space-y-4">
            {dive.blocks.map((b, i) => (
              <div key={i} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
                <h3 className="text-[17px] sm:text-[18px] font-semibold leading-snug text-violet-600 dark:text-violet-400">
                  <RichText text={b.title[lang]} />
                </h3>
                <p className="text-[calc(15.5px*var(--reader-scale))] sm:text-[calc(16px*var(--reader-scale))] leading-[1.8] text-[var(--text-muted)]">
                  <RichText text={b.body[lang]} />
                </p>
                {b.code && b.lang && <CodeWithOutput code={b.code} langKey={b.lang} />}
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.05] p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              {lang === "bn" ? "ইঞ্জিনিয়ারিং বেস্ট-প্র্যাকটিস চেকলিস্ট" : "Production Best-Practices Checklist"}
            </div>
            <ul className="space-y-1.5 text-[calc(14.5px*var(--reader-scale))] leading-[1.75]">
              {dive.checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                  <span><RichText text={item[lang]} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

export function PracticePromptBox({
  prompt,
  practiceKey,
  contextTitle,
}: {
  prompt: DeepPracticePrompt;
  practiceKey?: string;
  contextTitle?: string;
}) {
  const { lang } = useApp();
  const [showSol, setShowSol] = useState(false);
  const [struggleSec, setStruggleSec] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    if (!timerActive || struggleSec <= 0) return;
    const id = window.setInterval(() => {
      setStruggleSec((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive, struggleSec]);

  const handleRevealClick = () => {
    if (showSol) {
      setShowSol(false);
      return;
    }
    if (!timerActive && struggleSec === 0) {
      setTimerActive(true);
      setStruggleSec(30);
      return;
    }
    setShowSol(true);
  };

  const loopKey = practiceKey ? `lesson:${practiceKey}` : `prompt:${prompt.title.en}`;

  return (
    <section className="rounded-xl border border-[var(--brand)]/35 bg-[var(--brand-soft)]/35 dark:bg-[#1d311f]/20 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--brand)] dark:text-[var(--brand)]">
          <Wrench className="h-4 w-4" />
          {lang === "bn" ? "নিজে চেষ্টা করো · মিনি কোডিং চ্যালেঞ্জ" : "Try It Yourself · Mini Challenge"}
        </div>
        <span className="rounded-full bg-[var(--surface)] border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
          {lang === "bn" ? "প্যাসিভ রিডিং নয় — প্রোডিউস করো" : "Produce > Recognize"}
        </span>
      </div>

      <h3 className="text-[17px] sm:text-[18px] font-semibold leading-snug text-[var(--text)]">
        <RichText text={prompt.title[lang]} />
      </h3>
      <p className="text-[calc(15.5px*var(--reader-scale))] sm:text-[calc(16px*var(--reader-scale))] leading-[1.8] text-[var(--text-muted)]">
        <RichText text={prompt.prompt[lang]} />
      </p>

      <PracticeLoopBar itemKey={loopKey} compact />

      <p className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[calc(14.5px*var(--reader-scale))] leading-[1.75]">
        <strong>{lang === "bn" ? "ইঙ্গিত:" : "Hint:"}</strong> <RichText text={prompt.hint[lang]} />
      </p>

      <AiTeacherPromptCard
        topicTitle={contextTitle ?? prompt.title[lang]}
        langLabel={prompt.lang.toUpperCase()}
        customSeedPrompt={prompt.prompt.en}
      />

      {timerActive && struggleSec > 0 && !showSol && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-[12.5px] font-medium text-amber-900 dark:text-amber-200">
          <span>
            {lang === "bn"
              ? `আগে নিজে চেষ্টা করো (${struggleSec} সেকেন্ড) — এই স্ট্রাগলটাই তোমার ব্রেইন শার্প করে!`
              : `Try thinking for ${struggleSec}s first — this struggle wires real memory!`}
          </span>
          <button
            type="button"
            onClick={() => setShowSol(true)}
            className="font-bold underline hover:opacity-80 cursor-pointer"
          >
            {lang === "bn" ? "চেষ্টা করেছি, তবু দেখাও" : "I tried, reveal anyway"}
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-expanded={showSol}
          onClick={handleRevealClick}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-[13.5px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer"
        >
          <Eye className="h-4 w-4" />
          <span>
            {showSol
              ? lang === "bn"
                ? "সমাধান লুকাও"
                : "Hide Solution"
              : timerActive && struggleSec > 0
                ? lang === "bn"
                  ? "এখনই সমাধান দেখো"
                  : "Show Solution Now"
                : lang === "bn"
                  ? "নমুনা সমাধান দেখো"
                  : "Show Sample Solution"}
          </span>
          {showSol ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      {showSol && (
        <CodeWithOutput
          code={prompt.sampleSolution}
          langKey={prompt.lang}
          label={lang === "bn" ? "নমুনা সমাধান — পড়ে বন্ধ করে না দেখে লিখো!" : "Sample Solution — Close & Rebuild from Memory!"}
        />
      )}

      {prompt.variationTwists && prompt.variationTwists.length > 0 && (
        <div className="rounded-lg border border-[var(--tp-table-border)] bg-[var(--tp-cream)] p-3.5 space-y-2">
          <div className="text-[12px] font-bold text-[var(--text)]">
            {lang === "bn" ? "৬. Change & Vary টুইস্ট:" : "6. Change & Vary Twists:"}
          </div>
          <ul className="space-y-1 text-[13px] text-[var(--text-muted)]">
            {prompt.variationTwists.map((tw, idx) => (
              <li key={idx}>
                <strong className="text-[var(--text)]"><RichText text={tw.title[lang]} />:</strong>{" "}
                <RichText text={tw.prompt[lang]} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function NextBridgeCard({
  text,
  nextSlug,
  nextTitle,
}: {
  text: { bn: string; en: string };
  nextSlug: string;
  nextTitle: { bn: string; en: string };
}) {
  const { lang } = useApp();
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-5">
      <div className="space-y-1.5 max-w-[62ch]">
        <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-emerald-700 dark:text-emerald-300">
          <BookMarked className="h-4 w-4" />
          {lang === "bn" ? "পরের চ্যাপ্টারে কী আসছে?" : "Bridge to Next Chapter"}
        </div>
        <p className="text-[calc(15.5px*var(--reader-scale))] font-medium leading-[1.78] text-[var(--text)]"><RichText text={text[lang]} /></p>
      </div>
      <Link href={`/lessons/${nextSlug}`} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-emerald-500 shrink-0">
        <span><RichText text={nextTitle[lang]} /></span> <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

export function OnThisPageToc({
  hasDeep,
  codeMode,
}: {
  hasDeep: boolean;
  codeMode?: CodeMode;
}) {
  const { lang } = useApp();
  if (!hasDeep) return null;
  const codeLabel =
    codeMode === "csharp-only"
      ? { bn: "C# / .NET কোড", en: "C# / .NET Code" }
      : codeMode === "c-only"
      ? { bn: "C কোড", en: "C Code" }
      : codeMode === "rust-only"
      ? { bn: "Rust কোড", en: "Rust Code" }
      : codeMode === "polyglot-backend"
      ? { bn: "কোড (Python / Go / Node)", en: "Code (Python / Go / Node)" }
      : codeMode === "devops-sre"
      ? { bn: "কোড (Bash / YAML / IaC)", en: "Code (Bash / YAML / IaC)" }
      : codeMode === "postgres-dba"
      ? { bn: "PostgreSQL SQL", en: "PostgreSQL SQL" }
      : { bn: "কোড (C / Rust / C#)", en: "Code (C / Rust / C#)" };
  const items = [
    { id: "sec-primer", bn: "প্রাথমিক পরিভাষা", en: "Pre-Flight Primer" },
    { id: "sec-naive", bn: "সাধারণ ভুল চেষ্টা", en: "Naive Attempt" },
    { id: "sec-steps", bn: "ধাপে ধাপে ব্যাখ্যা", en: "Micro-Steps" },
    { id: "sec-viz", bn: "ভিজ্যুয়ালাইজার", en: "Visualizer" },
    { id: "sec-code", bn: codeLabel.bn, en: codeLabel.en },
    { id: "sec-traps", bn: "ভুল ও প্রোডাকশন ফাঁদ", en: "Errors & Traps" },
    { id: "sec-advanced", bn: "সিনিয়র ডিপ ডাইভ", en: "Senior Deep Dive" },
    { id: "sec-quiz", bn: "কুইজ ও সারসংক্ষেপ", en: "Quiz & Summary" },
  ];
  return (
    <aside className="sticky top-[78px] hidden w-48 shrink-0 self-start xl:block">
      <div className="border-l border-[var(--border)] pl-3.5 space-y-2">
        <div className="text-[12px] font-semibold text-[var(--text-muted)]">
          {lang === "bn" ? "এই চ্যাপ্টারে" : "On This Page"}
        </div>
        <ul className="space-y-1 text-[13px]">
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} className="block rounded-md py-1 text-[var(--text-muted)] transition hover:text-emerald-600 dark:hover:text-emerald-400">
                {it[lang]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
