"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, AlertTriangle, CheckCircle2, Box, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type OopStep = 0 | 1 | 2 | 3;

export function CSharpOopHeapViz() {
  const { lang } = useApp();
  const [step, setStep] = useState<OopStep>(0);

  const hasA = step >= 1;
  const hasB = step >= 2;
  const mutated = step >= 3;

  const studentName = mutated ? "Nadia" : "Rahim";
  const pointA = { x: 10, y: 20 };
  const pointB = mutated ? { x: 99, y: 20 } : { x: 10, y: 20 };

  const caption =
    step === 0
      ? lang === "bn"
        ? "শুরু করতে **১. Create `a`** বাটনে ক্লিক করো এবং পাশাপাশি `class` বনাম `struct`-এর মেমোরি আচরণ দেখো।"
        : "Click **1. Create `a`** to compare `class` (reference type) vs `struct` (value type) side-by-side."
      : step === 1
      ? lang === "bn"
        ? "`a` তৈরি হলো: `class Student`-এর আসল অবজেক্ট **Managed Heap** (`0x4A00`)-এ গেল, আর `struct Point` সরাসরি **Stack**-এ বসল।"
        : "Created `a`: `class Student` allocates its object on the **Managed Heap** (`0x4A00`), while `struct Point` sits directly on the **Stack**."
      : step === 2
      ? lang === "bn"
        ? "`var b = a;` চালালাম: **`class`-এ কেবল ঠিকানা কপি হলো** (দুজনই একই Heap অবজেক্ট দেখছে!), কিন্তু **`struct`-এ পুরো `{10, 20}` মান আলাদাভাবে কপি হলো**।"
        : "Ran `var b = a;`: for **`class`, only the reference address is copied** (both point to the same Heap object), while **`struct` makes a brand-new Stack copy**."
      : lang === "bn"
      ? "ফলাফল দেখো! **`b.Name = \"Nadia\"`** করায় `class`-এ **`a.Name`-ও বদলে `\"Nadia\"` হয়ে গেল** (shared Heap)! কিন্তু `struct`-এ **`b.X = 99`** হলেও **`a.X` আগের মতোই `10`** রইল!"
      : "Look at the result! Mutating **`b.Name = \"Nadia\"`** mutated **`a.Name` too** on the shared Heap object! Meanwhile, **`b.X = 99`** left **`a.X == 10`** untouched!";

  return (
    <div className="space-y-4">
      {/* Button sequence */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              step === 1
                ? "border-blue-500 bg-blue-600 text-white shadow-sm"
                : step === 0
                ? "border-blue-500 bg-blue-500/15 text-blue-700 dark:text-blue-300"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <span>1. Create</span>
            <code className="font-mono-code">a</code>
          </button>

          <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />

          <button
            type="button"
            onClick={() => setStep(2)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              step === 2
                ? "border-amber-500 bg-amber-600 text-white shadow-sm"
                : step === 1
                ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <span>2. Copy</span>
            <code className="font-mono-code">var b = a;</code>
          </button>

          <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />

          <button
            type="button"
            onClick={() => setStep(3)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              step === 3
                ? "border-rose-500 bg-rose-600 text-white shadow-sm"
                : step === 2
                ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <span>3. Mutate</span>
            <code className="font-mono-code">b</code>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "Reset" : "Reset"}</span>
        </button>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* LEFT: class Student (Reference Type) */}
        <div className="rounded-2xl border-2 border-amber-500/50 bg-[var(--surface-alt)] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono-code text-xs font-extrabold text-amber-700 dark:text-amber-300">
                class Student
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                {lang === "bn" ? "Reference Type (Shared Heap)" : "Reference Type (Shared Heap)"}
              </div>
            </div>
            <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
              Heap Ref
            </span>
          </div>

          <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono-code text-[11px] leading-relaxed text-[var(--text)]">
{hasA ? 'var a = new Student("Rahim");' : '// var a = new Student("Rahim");'}
{"\n"}
{hasB ? "var b = a;  // copies address!" : "// var b = a;"}
{"\n"}
{mutated ? 'b.Name = "Nadia";  // affects a too!' : '// b.Name = "Nadia";'}
          </pre>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            {/* Stack */}
            <div className="rounded-xl border border-blue-500/40 bg-[var(--surface)] p-2.5 space-y-2">
              <div className="flex items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-blue-300">
                <Layers className="h-3 w-3" />
                STACK
              </div>

              {!hasA && (
                <div className="rounded-lg border border-dashed border-[var(--border)] px-2 py-1.5 text-center text-[10px] text-[var(--text-muted)]">
                  empty
                </div>
              )}

              <AnimatePresence>
                {hasA && (
                  <motion.div
                    key="cls-a"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between rounded-lg border border-blue-500/40 bg-blue-500/10 px-2 py-1.5 font-mono-code text-xs"
                  >
                    <span className="font-bold">a</span>
                    <span className="text-amber-700 dark:text-amber-300 font-bold">0x4A00</span>
                  </motion.div>
                )}

                {hasB && (
                  <motion.div
                    key="cls-b"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between rounded-lg border border-amber-500/50 bg-amber-500/10 px-2 py-1.5 font-mono-code text-xs"
                  >
                    <span className="font-bold">b</span>
                    <span className="text-amber-700 dark:text-amber-300 font-bold">0x4A00</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Arrow SVG */}
            <div className="flex items-center justify-center">
              <svg width="36" height="60" viewBox="0 0 36 60" className="overflow-visible">
                {hasA && (
                  <motion.path
                    d={hasB ? "M 0 18 C 16 18, 18 30, 32 30" : "M 0 30 L 32 30"}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className={mutated ? "text-rose-500" : "text-amber-500"}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.25 }}
                  />
                )}
                {hasB && (
                  <motion.path
                    d="M 0 46 C 16 46, 18 30, 32 30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className={mutated ? "text-rose-500" : "text-amber-500"}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.25 }}
                  />
                )}
                {hasA && (
                  <polygon
                    points="30,25 38,30 30,35"
                    className={mutated ? "fill-rose-500" : "fill-amber-500"}
                  />
                )}
              </svg>
            </div>

            {/* Managed Heap */}
            <div
              className={`rounded-xl border p-2.5 space-y-2 ${
                mutated
                  ? "border-rose-500 bg-rose-500/10"
                  : "border-amber-500/50 bg-[var(--surface)]"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-bold text-amber-700 dark:text-amber-300">
                <span className="flex items-center gap-1">
                  <Box className="h-3 w-3" />
                  HEAP
                </span>
                <span className="font-mono-code">0x4A00</span>
              </div>

              {hasA ? (
                <motion.div
                  key={studentName}
                  initial={{ scale: 0.94, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`rounded-lg border px-2.5 py-2 font-mono-code text-xs ${
                    mutated
                      ? "border-rose-500 bg-[var(--surface)] text-rose-700 dark:text-rose-300"
                      : "border-amber-500/50 bg-amber-500/10 text-[var(--text)]"
                  }`}
                >
                  <div className="text-[10px] text-[var(--text-muted)]">Student</div>
                  <div className="font-extrabold">Name: &quot;{studentName}&quot;</div>
                </motion.div>
              ) : (
                <div className="rounded-lg border border-dashed border-[var(--border)] px-2 py-2 text-center text-[10px] text-[var(--text-muted)]">
                  empty
                </div>
              )}
            </div>
          </div>

          {/* Outcome badge */}
          <div
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-semibold ${
              mutated
                ? "border-rose-500/60 bg-rose-500/15 text-rose-800 dark:text-rose-200"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
            }`}
          >
            {mutated ? (
              <>
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                <span className="font-mono-code">
                  a.Name == &quot;Nadia&quot; &amp;&amp; b.Name == &quot;Nadia&quot;
                </span>
              </>
            ) : hasB ? (
              <span className="font-mono-code">
                ReferenceEquals(a, b) == true
              </span>
            ) : (
              <span>{lang === "bn" ? "একই অবজেক্ট শেয়ার হবে" : "Both refs share 1 object"}</span>
            )}
          </div>
        </div>

        {/* RIGHT: struct Point (Value Type) */}
        <div className="rounded-2xl border-2 border-emerald-500/50 bg-[var(--surface-alt)] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono-code text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                struct Point
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                {lang === "bn" ? "Value Type (Independent Stack Copy)" : "Value Type (Independent Stack Copy)"}
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              Stack Copy
            </span>
          </div>

          <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono-code text-[11px] leading-relaxed text-[var(--text)]">
{hasA ? "var a = new Point(10, 20);" : "// var a = new Point(10, 20);"}
{"\n"}
{hasB ? "var b = a;  // copies values!" : "// var b = a;"}
{"\n"}
{mutated ? "b.X = 99;   // a stays (10, 20)!" : "// b.X = 99;"}
          </pre>

          <div className="grid grid-cols-[1.3fr_0.7fr] items-stretch gap-2">
            {/* Stack */}
            <div className="rounded-xl border border-emerald-500/50 bg-[var(--surface)] p-2.5 space-y-2">
              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                <Layers className="h-3 w-3" />
                STACK
              </div>

              {!hasA && (
                <div className="rounded-lg border border-dashed border-[var(--border)] px-2 py-1.5 text-center text-[10px] text-[var(--text-muted)]">
                  empty
                </div>
              )}

              <AnimatePresence>
                {hasA && (
                  <motion.div
                    key="str-a"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-2.5 py-1.5 font-mono-code text-xs"
                  >
                    <span className="font-bold">a</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">
                      {"{ "}X:{pointA.x}, Y:{pointA.y}{" }"}
                    </span>
                  </motion.div>
                )}

                {hasB && (
                  <motion.div
                    key={`str-b-${pointB.x}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 font-mono-code text-xs ${
                      mutated
                        ? "border-sky-500 bg-sky-500/15"
                        : "border-emerald-500/50 bg-emerald-500/10"
                    }`}
                  >
                    <span className="font-bold">b</span>
                    <span
                      className={`font-bold ${
                        mutated
                          ? "text-sky-700 dark:text-sky-300"
                          : "text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {"{ "}X:{pointB.x}, Y:{pointB.y}{" }"}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Unused Heap */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/60 p-2 text-center">
              <Box className="mb-1 h-4 w-4 text-[var(--text-muted)] opacity-50" />
              <div className="text-[10px] font-bold text-[var(--text-muted)]">HEAP</div>
              <div className="font-mono-code text-[10px] text-[var(--text-muted)]">0B used</div>
            </div>
          </div>

          {/* Outcome badge */}
          <div
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-semibold ${
              mutated
                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
            }`}
          >
            {mutated ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span className="font-mono-code">a.X == 10 (unchanged!), b.X == 99</span>
              </>
            ) : hasB ? (
              <span className="font-mono-code">a &amp; b are separate copies</span>
            ) : (
              <span>{lang === "bn" ? "স্বাধীন মান কপি হবে" : "Full independent value copy"}</span>
            )}
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed text-[var(--text)]">
        <RichText text={caption} />
      </p>
    </div>
  );
}
