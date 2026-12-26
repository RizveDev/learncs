"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Highlight, themes } from "prism-react-renderer";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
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
  const { theme } = useApp();
  const prismLang = langKey === "csharp" ? "csharp" : langKey === "rust" ? "rust" : "c";

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#0f172a] dark:bg-[#090e1a] text-xs sm:text-[13px]">
      {label && (
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <span>{label}</span>
          <span>{langKey.toUpperCase()}</span>
        </div>
      )}
      <div className="overflow-x-auto">
        <Highlight theme={theme === "dark" ? themes.nightOwl : themes.vsDark} code={code} language={prismLang}>
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={{ ...style, background: "transparent" }} className="m-0 p-3.5 leading-relaxed font-mono-code">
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
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
      : level === "core"
      ? "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30"
      : "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30";
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wider ${cls}`}>
      {text}
    </span>
  );
}

export function PrimerBox({ primer }: { primer: DeepPrimer }) {
  const { lang } = useApp();
  return (
    <section id="sec-primer" className="scroll-mt-28 rounded-2xl border border-cyan-500/35 bg-cyan-500/5 p-5 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Info className="h-4 w-4 text-cyan-500" />
        <h2 className="text-base font-extrabold"><RichText text={primer.title[lang]} /></h2>
        <LevelPill level="start" text="Pre-Flight Primer" />
      </div>
      <p className="text-xs sm:text-sm text-[var(--text-muted)]"><RichText text={primer.intro[lang]} /></p>
      <div className="grid gap-2 sm:grid-cols-2">
        {primer.terms.map((t, i) => (
          <div key={i} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs">
            <span className="font-mono-code font-bold text-cyan-700 dark:text-cyan-300"><RichText text={t.term} />:</span>{" "}
            <span className="text-[var(--text-muted)]"><RichText text={t.meaning[lang]} /></span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NaiveExampleSection({ data }: { data: DeepNaiveExample }) {
  const { lang } = useApp();
  return (
    <section id="sec-naive" className="scroll-mt-28 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <LevelPill level="start" text={lang === "bn" ? "🟢 Level 0: Start Here" : "🟢 Level 0: Start Here"} />
        <h2 className="text-xl font-bold sm:text-2xl"><RichText text={data.heading[lang]} /></h2>
      </div>
      <p className="text-sm leading-relaxed text-[var(--text-muted)]"><RichText text={data.intro[lang]} /></p>
      <CodeWithOutput code={data.code} langKey={data.lang} output={data.output} label={lang === "bn" ? "প্রথমে যা ভুল হয় (Naive Attempt)" : "Naive First Attempt"} />
      <div className="rounded-xl border border-rose-500/35 bg-rose-500/5 p-4 space-y-1.5">
        <div className="text-xs font-bold text-rose-600 dark:text-rose-400">
          {lang === "bn" ? "কেন এটি কাজ করল না?" : "Why Did This Fail?"}
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--text-muted)]">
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
    <section id="sec-steps" className="scroll-mt-28 space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <LevelPill level="start" text={lang === "bn" ? "🟢 Level 1: Micro-Steps" : "🟢 Level 1: Micro-Steps"} />
        <h2 className="text-xl font-bold sm:text-2xl">
          {lang === "bn" ? "একদম ছোট ছোট ধাপে মূল ধারণা" : "Step-by-Step Building Blocks"}
        </h2>
      </div>

      <div className="space-y-6">
        {steps.map((s, idx) => (
          <div key={idx} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3 shadow-sm">
            <h3 className="text-base font-bold flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 font-mono-code text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                {idx + 1}
              </span>
              <RichText text={s.stepTitle[lang]} />
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]"><RichText text={s.explain[lang]} /></p>
            <CodeWithOutput code={s.code} langKey={s.lang} output={s.output} />
            <div className="rounded-xl bg-[var(--surface-alt)] px-4 py-3 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {lang === "bn" ? "কোড ব্যাখ্যা (Example Explained)" : "Example Explained"}
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-[var(--text-muted)]">
                {s.breakdown.map((b, bi) => (
                  <li key={bi}><RichText text={b[lang]} /></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {warning && (
        <div className="rounded-2xl border-2 border-amber-500/40 bg-amber-500/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4" />
            <RichText text={warning.title[lang]} />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {warning.items.map((it, i) => (
              <div key={i} className="rounded-xl border border-amber-500/25 bg-[var(--surface)] p-3 text-xs space-y-1">
                <code className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-code font-bold text-amber-700 dark:text-amber-300">
                  {it.symbol}
                </code>
                <div className="font-semibold"><RichText text={it.context[lang]} /></div>
                <div className="text-[var(--text-muted)]"><RichText text={it.meaning[lang]} /></div>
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
            key={it.expr}
            onClick={() => setSelected(idx)}
            className={`rounded-lg border px-3 py-1.5 font-mono-code text-xs font-bold transition cursor-pointer ${
              selected === idx
                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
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
        <div className="sm:col-span-3 pt-1 border-t border-[var(--border)] text-[var(--text)]">
          <RichText text={curr.explanation[lang]} />
        </div>
      </div>
    </div>
  );
}

export function TrapsSection({ traps }: { traps: DeepTrapItem[] }) {
  const { lang } = useApp();
  const sevBadge = (s: DeepTrapItem["severity"]) => {
    if (s === "security") return "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300";
    if (s === "crash") return "bg-rose-500/15 text-rose-600 dark:text-rose-300";
    if (s === "perf") return "bg-amber-500/15 text-amber-600 dark:text-amber-300";
    return "bg-blue-500/15 text-blue-600 dark:text-blue-300";
  };

  return (
    <section id="sec-traps" className="scroll-mt-28 space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <LevelPill level="senior" text={lang === "bn" ? "🟣 Level 3: Errors & Traps" : "🟣 Level 3: Errors & Traps"} />
        <h2 className="text-xl font-bold sm:text-2xl">
          {lang === "bn" ? "আসল কম্পাইলার এরর ও প্রোডাকশন ফাঁদ" : "Real Compiler Errors & Production Traps"}
        </h2>
      </div>

      <div className="space-y-5">
        {traps.map((t, i) => (
          <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-base font-bold">
                <ShieldAlert className="h-4 w-4 text-rose-500" />
                <RichText text={t.title[lang]} />
              </h3>
              <span className={`rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase ${sevBadge(t.severity)}`}>
                {t.severity}
              </span>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              <CodeWithOutput code={t.incorrectCode} langKey={t.lang} output={t.errorOutput} label="✗ Incorrect" />
              <CodeWithOutput code={t.correctCode} langKey={t.lang} label="✓ Correct" />
            </div>
            <p className="rounded-xl bg-[var(--surface-alt)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              <RichText text={t.explanation[lang]} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AdvancedDiveSection({ dive }: { dive: DeepAdvancedDive }) {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <section id="sec-advanced" className="scroll-mt-28 rounded-2xl border-2 border-violet-500/35 bg-violet-500/5 overflow-hidden">
      <button
        onClick={() => setOpen((x) => !x)}
        className="flex w-full items-center justify-between gap-3 p-5 text-left cursor-pointer hover:bg-violet-500/10 transition"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <LevelPill level="senior" text={lang === "bn" ? "🟣 Level 4: Senior Deep Dive" : "🟣 Level 4: Senior Deep Dive"} />
            <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
              {open ? (lang === "bn" ? "লুকাতে ক্লিক করো" : "Click to collapse") : (lang === "bn" ? "ঐচ্ছিক — খুলে দেখো" : "Optional — click to expand")}
            </span>
          </div>
          <h2 className="text-lg font-extrabold sm:text-xl"><RichText text={dive.heading[lang]} /></h2>
        </div>
        {open ? <ChevronUp className="h-5 w-5 shrink-0 text-violet-500" /> : <ChevronDown className="h-5 w-5 shrink-0 text-violet-500" />}
      </button>

      {open && (
        <div className="border-t border-violet-500/20 p-5 space-y-5">
          <p className="text-sm text-[var(--text-muted)]"><RichText text={dive.intro[lang]} /></p>
          <div className="space-y-4">
            {dive.blocks.map((b, i) => (
              <div key={i} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2.5">
                <h3 className="text-sm font-bold text-violet-600 dark:text-violet-400"><RichText text={b.title[lang]} /></h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]"><RichText text={b.body[lang]} /></p>
                {b.code && b.lang && <CodeWithOutput code={b.code} langKey={b.lang} />}
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              {lang === "bn" ? "ইঞ্জিনিয়ারিং বেস্ট-প্র্যাকটিস চেকলিস্ট" : "Production Best-Practices Checklist"}
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {dive.checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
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

export function PracticePromptBox({ prompt }: { prompt: DeepPracticePrompt }) {
  const { lang } = useApp();
  const [showSol, setShowSol] = useState(false);

  return (
    <section className="rounded-2xl border border-emerald-500/35 bg-emerald-500/5 p-5 space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
        <Wrench className="h-4 w-4" />
        {lang === "bn" ? "নিজে চেষ্টা করো (Mini Coding Challenge)" : "Try It Yourself — Mini Challenge"}
      </div>
      <h3 className="text-base font-bold"><RichText text={prompt.title[lang]} /></h3>
      <p className="text-xs sm:text-sm text-[var(--text-muted)]"><RichText text={prompt.prompt[lang]} /></p>
      <p className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs border border-[var(--border)]">
        <strong>{lang === "bn" ? "ইঙ্গিত:" : "Hint:"}</strong> <RichText text={prompt.hint[lang]} />
      </p>
      <button
        onClick={() => setShowSol((s) => !s)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
      >
        <Eye className="h-3.5 w-3.5" />
        {showSol ? (lang === "bn" ? "সমাধান লুকাও" : "Hide Solution") : (lang === "bn" ? "নমুনা সমাধান দেখো" : "Show Sample Solution")}
      </button>
      {showSol && <CodeWithOutput code={prompt.sampleSolution} langKey={prompt.lang} label="Sample Solution" />}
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
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-5">
      <div className="space-y-1 max-w-2xl">
        <div className="flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          <BookMarked className="h-3.5 w-3.5" />
          {lang === "bn" ? "পরের চ্যাপ্টারে কী আসছে?" : "Bridge to Next Chapter"}
        </div>
        <p className="text-sm font-medium leading-relaxed"><RichText text={text[lang]} /></p>
      </div>
      <Link href={`/lessons/${nextSlug}`} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shrink-0">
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
      ? "C# / .NET"
      : codeMode === "c-only"
      ? "C"
      : codeMode === "rust-only"
      ? "Rust"
      : "C / Rust / C#";
  const items = [
    { id: "sec-primer", bn: "Pre-Flight Primer", en: "Pre-Flight Primer" },
    { id: "sec-naive", bn: "Level 0: Naive", en: "Level 0: Naive" },
    { id: "sec-steps", bn: "Level 1: Micro-Steps", en: "Level 1: Micro-Steps" },
    { id: "sec-viz", bn: "Visualizer", en: "Visualizer" },
    { id: "sec-code", bn: codeLabel, en: codeLabel },
    { id: "sec-traps", bn: "Level 3: Traps", en: "Level 3: Traps" },
    { id: "sec-advanced", bn: "Level 4: Deep Dive", en: "Level 4: Deep Dive" },
    { id: "sec-quiz", bn: "Quiz & Summary", en: "Quiz & Summary" },
  ];
  return (
    <aside className="sticky top-28 hidden w-48 shrink-0 self-start xl:block">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2">
        <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          {lang === "bn" ? "এই চ্যাপ্টারে" : "On This Page"}
        </div>
        <ul className="space-y-1 text-xs">
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} className="block rounded-md px-2 py-1 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-emerald-600 dark:hover:text-emerald-400">
                {it[lang]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
