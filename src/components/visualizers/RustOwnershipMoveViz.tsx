"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowRightLeft,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  Eye,
  HardDrive,
  ShieldAlert,
  Terminal,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type OwnershipMode = "move" | "clone" | "shared" | "conflict";

interface ModeConfig {
  id: OwnershipMode;
  label: { bn: string; en: string };
  shortBadge: string;
  compiles: boolean;
  heapAllocs: number;
  dropCalls: string;
  code: string;
  compilerOutput: string;
  callout: { bn: string; en: string };
}

const HEAP_BYTES = ["'s'", "'y'", "'s'"];

const MODES: Record<OwnershipMode, ModeConfig> = {
  move: {
    id: "move",
    label: { bn: "Move (let s2 = s1;)", en: "Move (let s2 = s1;)" },
    shortBadge: "0 Heap Copy · 1 drop()",
    compiles: false,
    heapAllocs: 1,
    dropCalls: "1 (drop(s2) only)",
    code: `let s1 = String::from("sys"); // Stack { ptr: 0x7F00, len: 3, cap: 3 }
let s2 = s1;                  // Ownership MOVED -> s1 is now INVALID!
println!("{s2}");             // OK: s2 owns 0x7F00
println!("{s1}");             // COMPILE ERROR!`,
    compilerOutput: `error[E0382]: borrow of moved value: \`s1\`
 --> src/main.rs:4:16
  |
1 | let s1 = String::from("sys");
  |     -- move occurs because \`s1\` has type \`String\`, which does not implement \`Copy\`
2 | let s2 = s1;
  |          -- value moved here
4 | println!("{s1}");
  |           ^^^^ value borrowed here after move`,
    callout: {
      bn: "**Move সেমান্টিক্স (শূন্য হিপ কপি, কোনো Double-Free নয়!):** `let s2 = s1;` কেবল স্ট্যাকের **২৪ বাইট** `{ ptr, len: 3, cap: 3 }` `s2`-তে সরিয়ে নেয় এবং `s1`-কে **MOVED / INVALID** ঘোষণা করে। ফলে স্কোপ শেষে শুধু `s2`-এর জন্য একবারই `drop()` চলে — `s1` ব্যবহার করতে চাইলে কম্পাইলার সাথে সাথে `error[E0382]` ধরে দেয়!",
      en: "**Move Semantics (Zero Heap Copy, Zero Double-Free!):** `let s2 = s1;` moves only the **24-byte** stack header `{ ptr, len: 3, cap: 3 }` to `s2` and marks `s1` **MOVED / INVALID**. At scope exit, `drop()` runs exactly once for `s2` — attempting to print `s1` is rejected at compile time with `error[E0382]`!",
    },
  },
  clone: {
    id: "clone",
    label: { bn: "Clone (s1.clone())", en: "Clone (s1.clone())" },
    shortBadge: "2 Heap Allocs · Explicit Cost",
    compiles: true,
    heapAllocs: 2,
    dropCalls: "2 (drop(s2), drop(s1))",
    code: `let s1 = String::from("sys"); // Heap #1 at 0x7F00
let s2 = s1.clone();          // Explicit deep copy -> Heap #2 at 0x7F40
println!("{s1} & {s2}");      // Compiles OK! Both own separate buffers.`,
    compilerOutput: `Compiling ownership-demo v0.1.0
    Finished dev [unoptimized] target(s) in 0.24s
Output: sys & sys`,
    callout: {
      bn: "**`.clone()` — স্পষ্ট (Explicit) হিপ কপি:** যখন দুটো ভ্যারিয়েবলকেই আলাদা মালিকানা রাখতে হয়, তখন `s1.clone()` হিপে **দ্বিতীয় স্বাধীন বাফার (`0x7F40`)** অ্যালোকেট করে `['s','y','s']` কপি করে। Rust লুকিয়ে কখনো গভীর কপি করে না — `.clone()` দেখলেই বোঝা যায় এখানে হিপ অ্যালোকেশন খরচ হচ্ছে!",
      en: "**`.clone()` — Explicit Heap Allocation Cost:** When both variables must own independent data, `s1.clone()` allocates a **2nd Heap buffer (`0x7F40`)** and copies `['s','y','s']`. Rust never hides deep copies behind `=` — seeing `.clone()` makes every heap allocation explicit!",
    },
  },
  shared: {
    id: "shared",
    label: { bn: "Shared Borrows (&s1 × 2)", en: "Shared Borrows (&s1 × 2)" },
    shortBadge: "Compiles OK! · Read-Only",
    compiles: true,
    heapAllocs: 1,
    dropCalls: "1 (drop(s1) only)",
    code: `let s1 = String::from("sys"); // Owner on Stack -> Heap 0x7F00
let r1 = &s1;                 // Shared immutable borrow #1
let r2 = &s1;                 // Shared immutable borrow #2
println!("{r1}, {r2}");       // Compiles OK! Multiple readers allowed.`,
    compilerOutput: `Compiling ownership-demo v0.1.0
    Finished dev [unoptimized] target(s) in 0.22s
Output: sys, sys`,
    callout: {
      bn: "**Shared Borrows (`&s1 × 2`) — Compiles OK!** `r1` এবং `r2` দুজনেই মালিকানা না নিয়েই read-only রেফারেন্স (`&String`) ধার করেছে। কেউ ডেটা বদলাচ্ছে না বলে **একাধিক রিডার একসাথে ১০০% নিরাপদ** — কোনো হিপ কপি নেই, আর স্কোপ শেষে শুধু মালিক `s1`-ই মেমোরি `drop()` করে।",
      en: "**Shared Borrows (`&s1 × 2`) — Compiles OK!** Both `r1` and `r2` borrow read-only `&String` references without taking ownership. Because nobody mutates the buffer, **unlimited concurrent readers are 100% safe** — zero heap copies, and only owner `s1` calls `drop()` at scope exit.",
    },
  },
  conflict: {
    id: "conflict",
    label: {
      bn: "Mutable Conflict (&mut s1 + &s1)",
      en: "Mutable Conflict (&mut s1 + &s1)",
    },
    shortBadge: "Compile Error E0502",
    compiles: false,
    heapAllocs: 1,
    dropCalls: "Blocked at Compile Time",
    code: `let mut s1 = String::from("sys");
let r1 = &s1;                 // Immutable borrow starts here
let r2 = &mut s1;             // CONFLICT! Mutable borrow while r1 is live
println!("{r1}, {r2}");       // Rejected by Borrow Checker!`,
    compilerOutput: `error[E0502]: cannot borrow \`s1\` as mutable because it is also borrowed as immutable
 --> src/main.rs:3:10
  |
2 | let r1 = &s1;
  |          --- immutable borrow occurs here
3 | let r2 = &mut s1;
  |          ^^^^^^^ mutable borrow occurs here
4 | println!("{r1}, {r2}");
  |           ---- immutable borrow later used here`,
    callout: {
      bn: "**Aliasing XOR Mutability (`error[E0502]`):** `r1` (`&s1`) জীবিত থাকা অবস্থায় `r2` (`&mut s1`) তৈরি করলে Rust কম্পাইলার সাথে সাথে তা আটকে দেয়! কারণ `r2` যদি `push_str(...)` করে হিপ বাফার নতুন ঠিকানায় রি-অ্যালোকেট করত, তবে `r1` একটি **Dangling Pointer** হয়ে যেত — Rust এই বাগ রানটাইমে যেতেই দেয় না!",
      en: "**Aliasing XOR Mutability (`error[E0502]`):** Creating `r2 = &mut s1` while immutable borrow `r1 = &s1` is still live is rejected at compile time! If `r2` called `push_str(...)` and reallocated the heap buffer, `r1` would become a **Dangling Pointer** — Rust's borrow checker stops this bug before the binary even exists!",
    },
  },
};

export function RustOwnershipMoveViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<OwnershipMode>("move");
  const [moveTryPrintS1, setMoveTryPrintS1] = useState<boolean>(true);

  const cfg = MODES[mode];
  const isMoveErrorActive = mode === "move" && moveTryPrintS1;
  const effectiveCompiles = mode === "move" ? !moveTryPrintS1 : cfg.compiles;

  const moveValidCode = `let s1 = String::from("sys"); // Stack { ptr: 0x7F00, len: 3, cap: 3 }
let s2 = s1;                  // Ownership MOVED -> s1 is now INVALID!
println!("{s2}");             // Compiles OK! Zero heap copy, single drop(s2).`;

  const moveValidOutput = `Compiling ownership-demo v0.1.0
    Finished dev [unoptimized] target(s) in 0.21s
Output: sys  (1 heap alloc, 1 drop(s2))`;

  const displayedCode =
    mode === "move" && !moveTryPrintS1 ? moveValidCode : cfg.code;
  const displayedOutput =
    mode === "move" && !moveTryPrintS1 ? moveValidOutput : cfg.compilerOutput;

  return (
    <div className="space-y-4">
      {/* 4 Mode Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("move")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              mode === "move"
                ? "border-amber-500 bg-amber-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-amber-500/60 hover:text-[var(--text)]"
            }`}
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            <span>{MODES.move.label[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("clone")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              mode === "clone"
                ? "border-sky-500 bg-sky-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-sky-500/60 hover:text-[var(--text)]"
            }`}
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{MODES.clone.label[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("shared")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              mode === "shared"
                ? "border-emerald-500 bg-emerald-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60 hover:text-[var(--text)]"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{MODES.shared.label[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("conflict")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              mode === "conflict"
                ? "border-rose-500 bg-rose-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-rose-500/60 hover:text-[var(--text)]"
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>{MODES.conflict.label[lang]}</span>
          </button>
        </div>

        {/* Status Pill */}
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono-code text-[11px] font-bold ${
            effectiveCompiles
              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
              : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
          }`}
        >
          {effectiveCompiles ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : (
            <XCircle className="h-3.5 w-3.5" />
          )}
          <span>
            {effectiveCompiles
              ? lang === "bn"
                ? "Compiles OK!"
                : "Compiles OK!"
              : mode === "move"
              ? "error[E0382]"
              : "error[E0502]"}
          </span>
        </span>
      </div>

      {/* Interactive Toggle inside Move Mode: Test printing s1 vs s2 */}
      {mode === "move" && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/[0.07] px-3.5 py-2 text-xs">
          <span className="font-medium text-amber-950 dark:text-amber-100">
            <RichText
              text={
                lang === "bn"
                  ? "Move-এর পরে `s1` ব্যবহার করলে কী হয় পরীক্ষা করো:"
                  : "Test what happens when you use `s1` after the move:"
              }
            />
          </span>
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono-code text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setMoveTryPrintS1(true)}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                moveTryPrintS1
                  ? "bg-rose-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              println!(&quot;{"{s1}"}&quot;) → E0382
            </button>
            <button
              type="button"
              onClick={() => setMoveTryPrintS1(false)}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                !moveTryPrintS1
                  ? "bg-emerald-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              println!(&quot;{"{s2}"}&quot;) → OK
            </button>
          </div>
        </div>
      )}

      {/* Main Stack vs Heap Visualization */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="h-4 w-4 text-amber-500" />
            {lang === "bn"
              ? 'Rust Ownership & Borrow Checker: String::from("sys")'
              : 'Rust Ownership & Borrow Checker: String::from("sys")'}
          </span>
          <span className="font-mono-code text-[11px]">
            Heap Allocs: {cfg.heapAllocs} · Drop: {cfg.dropCalls}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          {/* STACK Frame */}
          <div className="rounded-xl border border-amber-500/40 bg-[var(--surface)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                <Cpu className="h-4 w-4" />
                {lang === "bn" ? "STACK ফ্রেম (main)" : "STACK Frame (main)"}
              </span>
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-amber-800 dark:text-amber-300">
                String = 24 B header
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-2.5"
              >
                {/* s1 slot */}
                <div
                  className={`rounded-xl border p-3 font-mono-code text-xs transition-all ${
                    mode === "move"
                      ? "border-dashed border-rose-500/60 bg-rose-500/[0.06] opacity-75"
                      : "border-emerald-500/50 bg-emerald-500/[0.07]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-extrabold ${
                        mode === "move"
                          ? "line-through text-rose-700 dark:text-rose-300"
                          : "text-emerald-800 dark:text-emerald-200"
                      }`}
                    >
                      {mode === "conflict" ? "mut s1: String" : "s1: String"}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        mode === "move"
                          ? "bg-rose-600 text-white"
                          : "bg-emerald-600 text-white"
                      }`}
                    >
                      {mode === "move" ? "MOVED / INVALID" : "OWNER · VALID"}
                    </span>
                  </div>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-[11px]">
                    <div className="rounded bg-[var(--surface-alt)] px-2 py-1 text-center">
                      <span className="text-[9px] text-[var(--text-muted)] block">ptr</span>
                      <span className="font-bold">
                        {mode === "move" ? "—" : "0x7F00"}
                      </span>
                    </div>
                    <div className="rounded bg-[var(--surface-alt)] px-2 py-1 text-center">
                      <span className="text-[9px] text-[var(--text-muted)] block">len</span>
                      <span className="font-bold">{mode === "move" ? "—" : "3"}</span>
                    </div>
                    <div className="rounded bg-[var(--surface-alt)] px-2 py-1 text-center">
                      <span className="text-[9px] text-[var(--text-muted)] block">cap</span>
                      <span className="font-bold">{mode === "move" ? "—" : "3"}</span>
                    </div>
                  </div>
                </div>

                {/* Second binding(s) based on mode */}
                {mode === "move" && (
                  <div className="rounded-xl border-2 border-amber-500 bg-amber-500/10 p-3 font-mono-code text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-amber-900 dark:text-amber-200">
                        s2: String
                      </span>
                      <span className="rounded bg-amber-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        NEW OWNER → 0x7F00
                      </span>
                    </div>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-[11px]">
                      <div className="rounded bg-[var(--surface)] px-2 py-1 text-center">
                        <span className="text-[9px] text-[var(--text-muted)] block">ptr</span>
                        <span className="font-bold text-amber-700 dark:text-amber-300">0x7F00</span>
                      </div>
                      <div className="rounded bg-[var(--surface)] px-2 py-1 text-center">
                        <span className="text-[9px] text-[var(--text-muted)] block">len</span>
                        <span className="font-bold">3</span>
                      </div>
                      <div className="rounded bg-[var(--surface)] px-2 py-1 text-center">
                        <span className="text-[9px] text-[var(--text-muted)] block">cap</span>
                        <span className="font-bold">3</span>
                      </div>
                    </div>
                  </div>
                )}

                {mode === "clone" && (
                  <div className="rounded-xl border-2 border-sky-500 bg-sky-500/10 p-3 font-mono-code text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-sky-900 dark:text-sky-200">
                        s2: String (clone)
                      </span>
                      <span className="rounded bg-sky-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        OWNER #2 → 0x7F40
                      </span>
                    </div>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-[11px]">
                      <div className="rounded bg-[var(--surface)] px-2 py-1 text-center">
                        <span className="text-[9px] text-[var(--text-muted)] block">ptr</span>
                        <span className="font-bold text-sky-700 dark:text-sky-300">0x7F40</span>
                      </div>
                      <div className="rounded bg-[var(--surface)] px-2 py-1 text-center">
                        <span className="text-[9px] text-[var(--text-muted)] block">len</span>
                        <span className="font-bold">3</span>
                      </div>
                      <div className="rounded bg-[var(--surface)] px-2 py-1 text-center">
                        <span className="text-[9px] text-[var(--text-muted)] block">cap</span>
                        <span className="font-bold">3</span>
                      </div>
                    </div>
                  </div>
                )}

                {mode === "shared" && (
                  <div className="grid grid-cols-2 gap-2 font-mono-code text-xs">
                    <div className="rounded-xl border border-emerald-500/60 bg-emerald-500/10 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-emerald-800 dark:text-emerald-200">
                          r1: &amp;String
                        </span>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                          RO
                        </span>
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                        <ArrowRight className="h-3 w-3 text-emerald-500" />
                        <span>borrows &amp;s1</span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-emerald-500/60 bg-emerald-500/10 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-emerald-800 dark:text-emerald-200">
                          r2: &amp;String
                        </span>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                          RO
                        </span>
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                        <ArrowRight className="h-3 w-3 text-emerald-500" />
                        <span>borrows &amp;s1</span>
                      </div>
                    </div>
                  </div>
                )}

                {mode === "conflict" && (
                  <div className="grid grid-cols-2 gap-2 font-mono-code text-xs">
                    <div className="rounded-xl border border-sky-500/60 bg-sky-500/10 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-sky-800 dark:text-sky-200">
                          r1: &amp;String
                        </span>
                        <span className="rounded bg-sky-600 px-1 py-0.5 text-[9px] font-bold text-white">
                          IMMUT
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                        active read borrow
                      </div>
                    </div>
                    <div className="rounded-xl border-2 border-rose-500 bg-rose-500/15 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-rose-800 dark:text-rose-200">
                          r2: &amp;mut String
                        </span>
                        <span className="rounded bg-rose-600 px-1 py-0.5 text-[9px] font-bold text-white">
                          E0502!
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                        conflicts with r1!
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* HEAP Panel */}
          <div className="rounded-xl border border-violet-500/40 bg-[var(--surface)] p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-700 dark:text-violet-300">
                <HardDrive className="h-4 w-4" />
                {lang === "bn" ? "HEAP মেমোরি (UTF-8 বাইট)" : "HEAP Memory (UTF-8 Bytes)"}
              </span>
              <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-violet-700 dark:text-violet-300">
                {cfg.heapAllocs} {cfg.heapAllocs === 1 ? "buffer" : "buffers"}
              </span>
            </div>

            {/* Buffer #1 at 0x7F00 */}
            <div className="rounded-xl border border-violet-500/45 bg-violet-500/[0.06] p-3 space-y-2">
              <div className="flex items-center justify-between font-mono-code text-[11px]">
                <span className="font-bold text-violet-800 dark:text-violet-200">
                  Heap #1 · 0x7F00
                </span>
                <span className="rounded bg-[var(--surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--text-muted)]">
                  {mode === "move"
                    ? "Owned by s2 (1 drop)"
                    : mode === "clone"
                    ? "Owned by s1"
                    : mode === "shared"
                    ? "Owned by s1 · 2 readers"
                    : "Protected by Borrow Checker"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {HEAP_BYTES.map((ch, idx) => (
                  <div
                    key={`h1-${idx}`}
                    className="rounded-lg border border-violet-500/40 bg-[var(--surface)] py-2 text-center font-mono-code"
                  >
                    <div className="text-[9px] text-[var(--text-muted)]">[{idx}]</div>
                    <div className="text-sm font-extrabold text-violet-700 dark:text-violet-300">
                      {ch}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Buffer #2 at 0x7F40 (only in Clone mode) */}
            <AnimatePresence mode="wait">
              {mode === "clone" ? (
                <motion.div
                  key="heap-buf-2"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="rounded-xl border-2 border-sky-500/60 bg-sky-500/[0.08] p-3 space-y-2"
                >
                  <div className="flex items-center justify-between font-mono-code text-[11px]">
                    <span className="font-bold text-sky-800 dark:text-sky-200">
                      Heap #2 · 0x7F40 (Deep Copy!)
                    </span>
                    <span className="rounded bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      Owned by s2
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {HEAP_BYTES.map((ch, idx) => (
                      <div
                        key={`h2-${idx}`}
                        className="rounded-lg border border-sky-500/45 bg-[var(--surface)] py-2 text-center font-mono-code"
                      >
                        <div className="text-[9px] text-[var(--text-muted)]">[{idx}]</div>
                        <div className="text-sm font-extrabold text-sky-700 dark:text-sky-300">
                          {ch}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="no-second-heap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)] px-3 py-4 text-center font-mono-code text-[11px] text-[var(--text-muted)]"
                >
                  {mode === "move"
                    ? lang === "bn"
                      ? "কোনো ২য় হিপ বাফার নেই — Move শূন্য কপিতে সম্পন্ন (O(1))!"
                      : "No 2nd heap buffer — Move is O(1) with zero heap copies!"
                    : mode === "shared"
                    ? lang === "bn"
                      ? "কোনো কপি নেই — r1 ও r2 সরাসরি 0x7F00 পড়ছে।"
                      : "No copy — r1 and r2 both read 0x7F00 safely."
                    : lang === "bn"
                      ? "কম্পাইলারেই আটকে দেওয়া হয়েছে — কোনো রানটাইম Dangling Pointer নয়!"
                      : "Blocked at compile time — zero risk of dangling heap pointer!"}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Code + Compiler Diagnostic Grid */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <Code2 className="h-3.5 w-3.5 text-amber-500" />
                Rust Source
              </span>
              <span className="font-mono-code">{cfg.shortBadge}</span>
            </div>
            <pre className="overflow-x-auto font-mono-code text-[11px] leading-relaxed text-[var(--text)]">
              {displayedCode}
            </pre>
          </div>

          <div
            className={`rounded-xl border p-3 space-y-1.5 ${
              effectiveCompiles
                ? "border-emerald-500/45 bg-emerald-500/[0.06]"
                : "border-rose-500/60 bg-rose-500/[0.08]"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
              <span
                className={`inline-flex items-center gap-1 ${
                  effectiveCompiles
                    ? "text-emerald-700 dark:text-emerald-300"
                    : "text-rose-700 dark:text-rose-300"
                }`}
              >
                <Terminal className="h-3.5 w-3.5" />
                rustc Borrow Checker Output
              </span>
              <span
                className={`font-mono-code font-bold ${
                  effectiveCompiles
                    ? "text-emerald-700 dark:text-emerald-300"
                    : "text-rose-700 dark:text-rose-300"
                }`}
              >
                {effectiveCompiles ? "PASS" : "REJECTED"}
              </span>
            </div>
            <pre
              className={`overflow-x-auto font-mono-code text-[11px] leading-relaxed ${
                effectiveCompiles
                  ? "text-emerald-950 dark:text-emerald-100"
                  : "text-rose-950 dark:text-rose-100"
              }`}
            >
              {displayedOutput}
            </pre>
          </div>
        </div>
      </div>

      {/* Explanatory Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-${isMoveErrorActive}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            !effectiveCompiles
              ? "border-rose-500/50 bg-rose-500/10 text-rose-950 dark:text-rose-100"
              : "border-emerald-500/45 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
          }`}
        >
          {!effectiveCompiles ? (
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          <p>
            <RichText text={cfg.callout[lang]} />
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
