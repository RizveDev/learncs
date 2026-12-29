"use client";

import React, { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { Check, Copy, Terminal } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { CodeExample, CodeLang, CodeMode } from "@/types/content";
import { RichText } from "./RichText";

const TAB_META: { id: CodeLang; label: string; prismLang: string; badge: string }[] = [
  { id: "c", label: "C", prismLang: "c", badge: "Manual" },
  { id: "rust", label: "Rust", prismLang: "rust", badge: "Ownership" },
  { id: "csharp", label: "C#", prismLang: "csharp", badge: "Managed GC" },
];

const SINGLE_MODE_CONFIG: Record<
  Exclude<CodeMode, "tri-lang">,
  { lang: CodeLang; label: string; badge: string; pillCls: string }
> = {
  "csharp-only": {
    lang: "csharp",
    label: "C# / .NET",
    badge: "Managed GC",
    pillCls: "bg-violet-600",
  },
  "c-only": {
    lang: "c",
    label: "C (Manual)",
    badge: "C11 / C17",
    pillCls: "bg-emerald-600",
  },
  "rust-only": {
    lang: "rust",
    label: "Rust (Ownership)",
    badge: "Edition 2021",
    pillCls: "bg-amber-600",
  },
};

export function CodeTabs({
  example,
  mode = "tri-lang",
}: {
  example: CodeExample;
  mode?: CodeMode;
}) {
  const { lang, theme, codeLang, setCodeLang } = useApp();
  const [copied, setCopied] = useState(false);

  const singleConfig = mode === "tri-lang" ? null : SINGLE_MODE_CONFIG[mode];
  const effectiveLang: CodeLang = singleConfig ? singleConfig.lang : codeLang;
  const active = example[effectiveLang];
  const meta = TAB_META.find((t) => t.id === effectiveLang)!;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(active.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2">
        <div className="flex items-center gap-1">
          {singleConfig ? (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white shadow-sm ${singleConfig.pillCls}`}
            >
              <span>{singleConfig.label}</span>
              <span className="rounded bg-white/20 px-1.5 py-0.5 text-[9px] font-semibold">
                {singleConfig.badge}
              </span>
            </div>
          ) : (
            TAB_META.map((tab) => {
              const isSelected = tab.id === codeLang;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCodeLang(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    isSelected
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${
                      isSelected ? "bg-white/20 text-white" : "bg-[var(--surface)] text-[var(--text-muted)]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <button
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-muted)] transition hover:text-[var(--text)] cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? (lang === "bn" ? "কপি হয়েছে" : "Copied") : (lang === "bn" ? "কপি" : "Copy")}
        </button>
      </div>

      {/* Code Block */}
      <div className="overflow-x-auto bg-[#1e1e1e] dark:bg-[#1a1a1a] text-xs sm:text-[13px]">
        <Highlight
          theme={theme === "dark" ? themes.nightOwl : themes.vsDark}
          code={active.code}
          language={meta.prismLang}
        >
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={{ ...style, backgroundColor: "transparent" }} className="m-0 p-4 leading-relaxed font-mono-code">
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  <span className="table-cell select-none pr-4 text-right text-slate-500 opacity-60">
                    {i + 1}
                  </span>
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

      {/* Note + Run cmd */}
      <div className="space-y-2 border-t border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-xs">
        <p className="font-medium leading-relaxed"><RichText text={active.note[lang]} /></p>
        <div className="flex items-center gap-2 rounded-lg bg-[var(--surface)] px-3 py-1.5 font-mono-code text-[11px] text-[var(--text-muted)] border border-[var(--border)]">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
          <span className="overflow-x-auto whitespace-nowrap">{active.runCmd}</span>
        </div>
      </div>
    </div>
  );
}
