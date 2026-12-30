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
  { id: "python", label: "Python", prismLang: "python", badge: "FastAPI" },
  { id: "go", label: "Go", prismLang: "go", badge: "Concurrency" },
  { id: "typescript", label: "Node.js", prismLang: "typescript", badge: "TypeScript" },
  { id: "bash", label: "Bash", prismLang: "bash", badge: "Linux · CLI" },
  { id: "yaml", label: "YAML", prismLang: "yaml", badge: "K8s · GitOps" },
  { id: "hcl", label: "Docker / HCL", prismLang: "bash", badge: "IaC · Build" },
  { id: "sql", label: "PostgreSQL", prismLang: "sql", badge: "PG 18/19" },
];

const TRI_LANG_TABS = TAB_META.filter((t) => t.id === "c" || t.id === "rust" || t.id === "csharp");
const POLYGLOT_BACKEND_TABS = TAB_META.filter(
  (t) => t.id === "python" || t.id === "go" || t.id === "typescript",
);
const DEVOPS_SRE_TABS = TAB_META.filter(
  (t) => t.id === "bash" || t.id === "yaml" || t.id === "hcl",
);

const SINGLE_MODE_CONFIG: Record<
  Exclude<CodeMode, "tri-lang" | "polyglot-backend" | "devops-sre">,
  { lang: CodeLang; label: string; badge: string; pillCls: string }
> = {
  "postgres-dba": {
    lang: "sql",
    label: "PostgreSQL 18/19",
    badge: "SQL · Internals",
    pillCls: "bg-indigo-600",
  },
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
  const [polyglotLang, setPolyglotLang] = useState<"python" | "go" | "typescript">("python");
  const [devopsLang, setDevopsLang] = useState<"bash" | "yaml" | "hcl">("bash");

  const isPolyglot = mode === "polyglot-backend";
  const isDevops = mode === "devops-sre";
  const singleConfig =
    mode === "tri-lang" || isPolyglot || isDevops ? null : SINGLE_MODE_CONFIG[mode];
  const effectiveLang: CodeLang = singleConfig
    ? singleConfig.lang
    : isPolyglot
      ? polyglotLang
      : isDevops
        ? devopsLang
        : codeLang;
  const active =
    example[effectiveLang] ??
    example.sql ??
    example.bash ??
    example.yaml ??
    example.hcl ??
    example.python ??
    example.go ??
    example.typescript ??
    example.c ??
    example.rust ??
    example.csharp;
  const meta = TAB_META.find((t) => t.id === effectiveLang) ?? TAB_META[0];
  const tabList = isPolyglot
    ? POLYGLOT_BACKEND_TABS
    : isDevops
      ? DEVOPS_SRE_TABS
      : TRI_LANG_TABS;

  if (!active) return null;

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
            tabList.map((tab) => {
              const isSelected = tab.id === effectiveLang;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (isPolyglot) {
                      setPolyglotLang(tab.id as "python" | "go" | "typescript");
                    } else if (isDevops) {
                      setDevopsLang(tab.id as "bash" | "yaml" | "hcl");
                    } else {
                      setCodeLang(tab.id);
                    }
                  }}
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
