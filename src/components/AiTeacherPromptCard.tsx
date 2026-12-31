"use client";

import React, { useMemo, useState } from "react";
import { Bot, Check, Copy, ChevronDown, ChevronUp } from "lucide-react";
import { useApp } from "@/context/AppContext";

type CoachingMode = "hint" | "challenge" | "why-failed" | "rebuild-quiz";

const MODES: { id: CoachingMode; bn: string; en: string }[] = [
  { id: "hint", bn: "১টা ছোট হিন্ট", en: "1 Tiny Hint" },
  { id: "challenge", bn: "আমার লজিক চ্যালেঞ্জ করো", en: "Challenge My Logic" },
  { id: "why-failed", bn: "কেন ফেল করলো", en: "Why It Failed" },
  { id: "rebuild-quiz", bn: "না দেখে রি-বিল্ড কুইজ", en: "Rebuild Quiz" },
];

export function AiTeacherPromptCard({
  topicTitle,
  langLabel,
  customSeedPrompt,
  defaultOpen = false,
}: {
  topicTitle: string;
  langLabel?: string;
  customSeedPrompt?: string;
  defaultOpen?: boolean;
}) {
  const { lang } = useApp();
  const [open, setOpen] = useState(defaultOpen);
  const [mode, setMode] = useState<CoachingMode>("hint");
  const [attempt, setAttempt] = useState("");
  const [copied, setCopied] = useState(false);

  const generatedPrompt = useMemo(() => {
    const context = `Topic: "${topicTitle}"${langLabel ? ` (${langLabel})` : ""}`;
    const userSnippet = attempt.trim()
      ? `\n\nMy current attempt / error:\n\`\`\`\n${attempt.trim()}\n\`\`\``
      : "";
    const seed = customSeedPrompt ? `\nExtra context: ${customSeedPrompt}` : "";
    const replyLang = lang === "bn" ? "Explain in simple Bengali (keep code & terms in English)." : "Explain clearly in concise English.";

    if (mode === "hint") {
      return `Act as my strict Socratic programming teacher, NOT a code solver.\n${context}${seed}${userSnippet}\n\nRules:\n1. Do NOT give me the complete code or direct final answer.\n2. Give me ONLY 1 small guiding hint or ask 1 targeted question that forces me to think.\n3. Wait for my response before revealing the next hint.\n${replyLang}`;
    }
    if (mode === "challenge") {
      return `Act as a senior engineer reviewing my thinking.\n${context}${seed}${userSnippet}\n\nRules:\n1. Do NOT rewrite my code for me.\n2. Challenge my assumptions and point out 2 edge cases or hidden traps I might have missed.\n3. Ask me how I would handle them.\n${replyLang}`;
    }
    if (mode === "why-failed") {
      return `Act as a debugging mentor.\n${context}${seed}${userSnippet}\n\nRules:\n1. Do NOT paste the fixed code.\n2. Explain the root cause of why my approach or error happened in 3 short bullets.\n3. Give me a verification step so I can fix it myself.\n${replyLang}`;
    }
    return `Act as a recall coach.\n${context}${seed}\n\nRules:\n1. I want to rebuild this concept from memory without looking at notes.\n2. Ask me 3 short escalating questions (from blank-slate structure to an edge-case twist), one at a time.\n3. Do NOT reveal answers until I reply.\n${replyLang}`;
  }, [topicTitle, langLabel, attempt, customSeedPrompt, mode, lang]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--brand)]/35 bg-[var(--brand-soft)]/60 dark:bg-[#1d311f]/40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition hover:bg-[var(--brand-soft)] dark:hover:bg-[#1d311f]/70 cursor-pointer"
      >
        <span className="flex items-center gap-2 text-[13px] font-bold text-[var(--brand)] dark:text-[var(--brand)]">
          <Bot className="h-4 w-4 shrink-0" />
          <span>
            {lang === "bn"
              ? "AI-কে Solver নয়, Teacher বানাও (Socratic Prompt)"
              : "Use AI as a Teacher, Not a Solver (Socratic Prompt)"}
          </span>
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-[var(--brand)]" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-[var(--brand)]" />
        )}
      </button>

      {open && (
        <div className="space-y-3 border-t border-[var(--brand)]/25 bg-[var(--surface)] p-4">
          <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">
            {lang === "bn"
              ? "AI যদি সব কোড লিখে দেয়, প্র্যাকটিসটা AI করছে — তুমি না। নিচের যেকোনো মোড বেছে প্রম্পট কপি করে ChatGPT/Claude/Gemini-তে পেস্ট করো:"
              : "If AI writes the code, AI gets the reps — not you. Copy a Socratic prompt into any AI to force your own brain to work:"}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`rounded-full border px-3 py-1 text-[11.5px] font-semibold transition cursor-pointer ${
                  mode === m.id
                    ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--brand)]"
                }`}
              >
                {m[lang]}
              </button>
            ))}
          </div>

          <textarea
            value={attempt}
            onChange={(e) => setAttempt(e.target.value)}
            rows={2}
            placeholder={
              lang === "bn"
                ? "(ঐচ্ছিক) তোমার কোড বা এরর মেসেজ এখানে পেস্ট করো..."
                : "(Optional) Paste your current code attempt or error message..."
            }
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono-code text-[12px] text-[var(--text)] outline-none focus:border-[var(--brand)]"
          />

          <pre className="max-h-36 overflow-auto rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3 font-mono-code text-[11.5px] leading-relaxed text-[var(--text-muted)] whitespace-pre-wrap">
            {generatedPrompt}
          </pre>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[var(--text-muted)]">
              {lang === "bn"
                ? "টিপ: উত্তর না দেখে নিজে টাইপ করার চেষ্টা করো।"
                : "Tip: Keep your hands on the keyboard."}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-1.5 text-[12px] font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>
                {copied
                  ? lang === "bn"
                    ? "প্রম্পট কপি হয়েছে ✓"
                    : "Prompt Copied ✓"
                  : lang === "bn"
                    ? "প্রম্পট কপি করো"
                    : "Copy Socratic Prompt"}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
