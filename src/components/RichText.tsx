"use client";

import React from "react";

/**
 * Lightweight, safe inline formatter that turns `code` into styled <code>,
 * **bold** into <strong>, and *italic* into <em> (with recursive inline parsing
 * inside bold/italic so nested **`code`** renders cleanly) without
 * dangerouslySetInnerHTML.
 */
function parseInline(text: string, keyPrefix = "rt"): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+(?:\*(?!\*)[^*]+)*\*\*|\*[^\s*](?:[^*\n]*[^\s*])?\*)/g);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (!part) return null;

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={key}
          className="rounded-md bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[0.9em] font-semibold text-emerald-700 dark:text-emerald-300 border border-[var(--border)]/70"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={key} className="font-bold text-[var(--text)]">
          {parseInline(part.slice(2, -2), key)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length >= 3) {
      return (
        <em key={key} className="italic">
          {parseInline(part.slice(1, -1), key)}
        </em>
      );
    }

    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export function RichText({ text }: { text: string }) {
  return <>{parseInline(text)}</>;
}
