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
          className="rounded bg-emerald-500/[0.08] dark:bg-emerald-400/[0.11] px-1.5 py-[1px] font-mono-code text-[0.87em] font-medium text-emerald-700 dark:text-emerald-300"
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
