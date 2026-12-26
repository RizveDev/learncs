import React from "react";
import {
  Braces,
  Cpu,
  GitBranch,
  Lock,
  Sigma,
  Terminal,
  Zap,
} from "lucide-react";

/**
 * Lightweight, server-rendered decorative side rails for the LearnCS homepage.
 * Pure CSS + inline SVG + lucide-react icons (zero extra JS, zero layout shift).
 * Strictly aria-hidden and pointer-events-none so interactions are never blocked.
 */
export function HeroSideDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Ambient edge glows visible from xl upward */}
      <div className="hidden xl:block absolute -left-24 -top-20 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/18" />
      <div className="hidden xl:block absolute -right-24 -top-16 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/16" />

      {/* Subtle large syntax watermarks on ultra-wide & 2xl */}
      <div className="hidden 2xl:block absolute left-8 min-[1720px]:left-16 top-4 font-mono-code text-[110px] font-black leading-none text-emerald-500/[0.08] dark:text-emerald-400/[0.10]">
        {"{"}
      </div>
      <div className="hidden 2xl:block absolute right-8 min-[1720px]:right-16 bottom-2 font-mono-code text-[96px] font-black leading-none text-cyan-500/[0.08] dark:text-cyan-400/[0.10]">
        {"/>"}
      </div>

      {/* LEFT HERO GUTTER (2xl+) */}
      <div className="hidden 2xl:flex absolute left-4 min-[1720px]:left-10 top-10 bottom-8 w-[176px] min-[1720px]:w-[228px] flex-col justify-between">
        {/* Terminal Mini-Card */}
        <div className="side-sticker side-float-a rounded-2xl p-3 -rotate-2">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-auto font-mono-code text-[9px] text-[var(--text-muted)]">rust · sh</span>
          </div>
          <div className="space-y-1 font-mono-code text-[10px] leading-snug">
            <div className="flex items-center gap-1 text-[var(--text-muted)]">
              <Terminal className="h-3 w-3 shrink-0 text-emerald-500" />
              <span className="truncate">$ cargo run --release</span>
            </div>
            <div className="text-emerald-600 dark:text-emerald-400 font-semibold">
              ✓ Compiled · 0 warnings
            </div>
          </div>
        </div>

        {/* Memory Pointer + Big-O Row */}
        <div className="space-y-2.5 pl-2">
          <div className="side-sticker side-float-b inline-flex items-center gap-2 rounded-xl px-3 py-1.5 rotate-1 font-mono-code text-[10px]">
            <Cpu className="h-3.5 w-3.5 text-amber-500" />
            <span className="text-[var(--text-muted)]">0x7FFC</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">→ *ptr</span>
          </div>

          <div className="side-sticker side-float-c rounded-xl p-2.5 -rotate-1">
            <div className="flex items-center justify-between font-mono-code text-[9px] mb-1">
              <span className="text-cyan-600 dark:text-cyan-400 font-bold">O(log n)</span>
              <span className="text-[var(--text-muted)]">vs O(n)</span>
            </div>
            <svg viewBox="0 0 120 34" className="h-7 w-full overflow-visible" fill="none">
              <path d="M2 30 L118 30" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
              <path d="M2 30 L110 6" stroke="#f43f5e" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d="M2 30 Q26 11, 116 10" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="116" cy="10" r="2.6" fill="#10b981" />
            </svg>
          </div>
        </div>
      </div>

      {/* RIGHT HERO GUTTER (2xl+) */}
      <div className="hidden 2xl:flex absolute right-4 min-[1720px]:right-10 top-10 bottom-8 w-[176px] min-[1720px]:w-[228px] flex-col justify-between items-end">
        {/* <LearnCS /> Code Card */}
        <div className="side-sticker side-float-b w-full rounded-2xl p-3 rotate-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
              <Braces className="h-2.5 w-2.5" /> LearnCS
            </span>
            <span className="font-mono-code text-[9px] text-[var(--text-muted)]">C · Rs · C#</span>
          </div>
          <div className="font-mono-code text-[10px] leading-relaxed">
            <span className="text-violet-600 dark:text-violet-400">await</span>{" "}
            <span className="text-cyan-600 dark:text-cyan-400">Task</span>
            <span className="text-[var(--text-muted)]">.WhenAll(</span>
            <span className="text-amber-600 dark:text-amber-400">learn</span>
            <span className="text-[var(--text-muted)]">);</span>
          </div>
        </div>

        {/* Status + Binary Strip */}
        <div className="space-y-2.5 pr-2 flex flex-col items-end">
          <div className="side-sticker side-float-a inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 -rotate-1 font-mono-code text-[10px]">
            <Zap className="h-3 w-3 text-emerald-500" />
            <span className="text-[var(--text-muted)]">GET /api</span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
              200 OK
            </span>
          </div>

          <div className="side-sticker side-float-c rounded-xl px-3 py-2 rotate-1 font-mono-code text-[9px] tracking-widest text-[var(--text-muted)]">
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span className="text-cyan-600 dark:text-cyan-400 font-bold tracking-normal">ASCII &quot;LC&quot;</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
            <div>01001100 01000011</div>
          </div>
        </div>
      </div>

      {/* Compact edge pills for medium-wide laptops (1360px–1535px, e.g. 1440px) */}
      <div className="hidden min-[1360px]:flex 2xl:hidden absolute left-3 top-14 flex-col gap-3">
        <div className="side-sticker side-float-a rounded-xl px-2.5 py-1.5 font-mono-code text-[9px] -rotate-2 text-emerald-600 dark:text-emerald-400 font-bold">
          {"{ } fn()"}
        </div>
        <div className="side-sticker side-float-b rounded-xl px-2.5 py-1.5 font-mono-code text-[9px] rotate-1 text-amber-600 dark:text-amber-400 font-bold">
          0x7FFC
        </div>
      </div>
      <div className="hidden min-[1360px]:flex 2xl:hidden absolute right-3 top-16 flex-col gap-3 items-end">
        <div className="side-sticker side-float-b rounded-xl px-2.5 py-1.5 font-mono-code text-[9px] rotate-2 text-cyan-600 dark:text-cyan-400 font-bold">
          {"<LearnCS/>"}
        </div>
        <div className="side-sticker side-float-a rounded-xl px-2.5 py-1.5 font-mono-code text-[9px] -rotate-1 text-violet-600 dark:text-violet-400 font-bold">
          200 OK
        </div>
      </div>
    </div>
  );
}

/**
 * Full-height vertical circuit traces & staggered developer/science stickers
 * flanking the 4 main homepage sections below the hero.
 */
export function PageSideRails() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none hidden xl:block absolute inset-0 overflow-hidden">
      {/* Subtle vertical ambient edge glows */}
      <div className="absolute -left-32 top-[16%] h-96 w-96 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/12" />
      <div className="absolute -right-32 top-[30%] h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/12" />
      <div className="absolute -left-32 bottom-[14%] h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/10" />
      <div className="absolute -right-32 bottom-[8%] h-96 w-96 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/10" />

      {/* Subtle PCB / Circuit Vertical Traces (Left & Right) */}
      <svg
        className="side-trace-fade hidden 2xl:block absolute left-3 min-[1720px]:left-8 top-0 h-full w-24 text-emerald-500/35 dark:text-emerald-400/32"
        viewBox="0 0 96 1200"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M22 0 V210 L46 234 V490 L18 518 V860 L48 890 V1200" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 5" />
        <path d="M58 60 V330 L32 356 V660 L66 694 V1040" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="22" cy="210" r="3.5" fill="currentColor" />
        <circle cx="46" cy="490" r="3" fill="currentColor" />
        <circle cx="18" cy="860" r="3.5" fill="currentColor" />
        <circle cx="58" cy="330" r="2.8" fill="currentColor" />
        <circle cx="66" cy="694" r="3" fill="currentColor" />
      </svg>

      <svg
        className="side-trace-fade hidden 2xl:block absolute right-3 min-[1720px]:right-8 top-0 h-full w-24 text-cyan-500/35 dark:text-cyan-400/32"
        viewBox="0 0 96 1200"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M74 0 V180 L48 206 V520 L78 550 V840 L44 874 V1200" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 5" />
        <path d="M36 90 V390 L64 418 V720 L30 754 V1100" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="74" cy="180" r="3.5" fill="currentColor" />
        <circle cx="48" cy="520" r="3" fill="currentColor" />
        <circle cx="78" cy="840" r="3.5" fill="currentColor" />
        <circle cx="36" cy="390" r="2.8" fill="currentColor" />
        <circle cx="30" cy="754" r="3" fill="currentColor" />
      </svg>

      {/* LEFT RAIL STICKERS (2xl+) */}
      <div className="hidden 2xl:block">
        {/* C Memory Sticker */}
        <div className="side-sticker side-float-a absolute left-5 min-[1720px]:left-12 top-[9%] w-[166px] min-[1720px]:w-[204px] rounded-2xl p-3 -rotate-2">
          <div className="flex items-center justify-between font-mono-code text-[9px] text-blue-600 dark:text-blue-400 font-bold mb-1">
            <span>C17 · stack</span>
            <span>4 bytes</span>
          </div>
          <code className="block font-mono-code text-[11px] text-[var(--text)]">
            int x = <span className="text-emerald-600 dark:text-emerald-400">42</span>;
          </code>
          <div className="mt-1.5 grid grid-cols-4 gap-1 font-mono-code text-[8px] text-center text-[var(--text-muted)]">
            {["2A", "00", "00", "00"].map((b, i) => (
              <span key={i} className="rounded bg-[var(--surface-alt)] py-0.5 border border-[var(--border)]">
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Rust Ownership Sticker */}
        <div className="side-sticker side-float-c absolute left-6 min-[1720px]:left-14 top-[36%] w-[166px] min-[1720px]:w-[200px] rounded-xl px-3 py-2.5 rotate-2">
          <div className="font-mono-code text-[9px] font-bold text-amber-600 dark:text-amber-400 mb-1">
            Rust · borrow checker
          </div>
          <code className="block font-mono-code text-[10px] text-[var(--text-muted)]">
            fn swap&lt;<span className="text-emerald-600 dark:text-emerald-400">&apos;a</span>&gt;(p: &amp;mut T)
          </code>
        </div>

        {/* Future Science / Math Sticker */}
        <div className="side-sticker side-float-b absolute left-5 min-[1720px]:left-12 top-[62%] w-[166px] min-[1720px]:w-[202px] rounded-2xl p-3 -rotate-1">
          <div className="flex items-center gap-1.5 font-mono-code text-[9px] font-bold text-teal-600 dark:text-teal-400 mb-1">
            <Sigma className="h-3 w-3" />
            <span>CS · Math · Physics</span>
          </div>
          <div className="font-mono-code text-[11px] text-[var(--text)]">
            ∑ f(x)·Δx <span className="text-[var(--text-muted)]">→</span> O(n log n)
          </div>
        </div>

        {/* Linux/Kernel Mini Pill */}
        <div className="side-sticker side-float-a absolute left-7 min-[1720px]:left-14 bottom-[10%] inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 rotate-1 font-mono-code text-[10px]">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[var(--text-muted)]">epoll</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">ready</span>
        </div>
      </div>

      {/* RIGHT RAIL STICKERS (2xl+) */}
      <div className="hidden 2xl:block">
        {/* Security Sticker */}
        <div className="side-sticker side-float-b absolute right-5 min-[1720px]:right-12 top-[11%] w-[166px] min-[1720px]:w-[204px] rounded-2xl p-3 rotate-2">
          <div className="flex items-center gap-1.5 font-mono-code text-[9px] font-bold text-rose-600 dark:text-rose-400 mb-1">
            <Lock className="h-3 w-3" />
            <span>SECURITY</span>
          </div>
          <div className="font-mono-code text-[10px] font-semibold text-[var(--text)]">
            TLS 1.3 · Zero Trust
          </div>
          <div className="mt-1 text-[9px] font-mono-code text-emerald-600 dark:text-emerald-400">
            ✓ mTLS · OWASP Defended
          </div>
        </div>

        {/* Git Branch Mini SVG Sticker */}
        <div className="side-sticker side-float-a absolute right-6 min-[1720px]:right-14 top-[39%] w-[166px] min-[1720px]:w-[200px] rounded-2xl p-3 -rotate-2">
          <div className="flex items-center justify-between font-mono-code text-[9px] font-bold text-fuchsia-600 dark:text-fuchsia-400 mb-1.5">
            <span className="inline-flex items-center gap-1">
              <GitBranch className="h-3 w-3" /> main
            </span>
            <span className="text-[var(--text-muted)]">clean</span>
          </div>
          <svg viewBox="0 0 140 28" className="h-6 w-full" fill="none">
            <path d="M8 14 H132" stroke="#10b981" strokeWidth="2" />
            <path d="M36 14 Q52 4, 68 4 H92 Q106 4, 114 14" stroke="#a855f7" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx="14" cy="14" r="3.5" fill="#10b981" />
            <circle cx="36" cy="14" r="3.5" fill="#10b981" />
            <circle cx="78" cy="4" r="3" fill="#a855f7" />
            <circle cx="114" cy="14" r="3.5" fill="#10b981" />
          </svg>
        </div>

        {/* SQL / B-Tree Index Sticker */}
        <div className="side-sticker side-float-c absolute right-5 min-[1720px]:right-12 top-[65%] w-[166px] min-[1720px]:w-[202px] rounded-xl px-3 py-2.5 rotate-1">
          <div className="font-mono-code text-[9px] font-bold text-cyan-600 dark:text-cyan-400 mb-1">
            SQL · Index Scan
          </div>
          <code className="block font-mono-code text-[10px] text-[var(--text-muted)]">
            SELECT * <span className="text-emerald-600 dark:text-emerald-400">0.4ms</span>
          </code>
        </div>

        {/* C# Span Sticker */}
        <div className="side-sticker side-float-b absolute right-7 min-[1720px]:right-14 bottom-[10%] inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 -rotate-1 font-mono-code text-[10px]">
          <span className="text-violet-600 dark:text-violet-400 font-bold">Span&lt;T&gt;</span>
          <span className="text-[var(--text-muted)]">0 alloc</span>
        </div>
      </div>

      {/* Compact single-line pills for medium-wide laptops (1360px–1535px, e.g. 1440px) */}
      <div className="hidden min-[1360px]:flex 2xl:hidden absolute left-2.5 top-[22%] flex-col gap-28 font-mono-code text-[9px]">
        <div className="side-sticker side-float-a rounded-lg px-2 py-1 text-blue-600 dark:text-blue-400 font-bold -rotate-2">
          int x=42
        </div>
        <div className="side-sticker side-float-b rounded-lg px-2 py-1 text-amber-600 dark:text-amber-400 font-bold rotate-1">
          &amp;mut T
        </div>
        <div className="side-sticker side-float-c rounded-lg px-2 py-1 text-teal-600 dark:text-teal-400 font-bold -rotate-1">
          ∑ Δx
        </div>
      </div>
      <div className="hidden min-[1360px]:flex 2xl:hidden absolute right-2.5 top-[24%] flex-col gap-28 items-end font-mono-code text-[9px]">
        <div className="side-sticker side-float-b rounded-lg px-2 py-1 text-rose-600 dark:text-rose-400 font-bold rotate-2">
          TLS 1.3
        </div>
        <div className="side-sticker side-float-a rounded-lg px-2 py-1 text-fuchsia-600 dark:text-fuchsia-400 font-bold -rotate-1">
          git main
        </div>
        <div className="side-sticker side-float-c rounded-lg px-2 py-1 text-violet-600 dark:text-violet-400 font-bold rotate-1">
          Span&lt;T&gt;
        </div>
      </div>
    </div>
  );
}
