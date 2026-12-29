"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Brain,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Cpu,
  FlaskConical,
  FolderGit2,
  Globe2,
  Layers,
  LayoutDashboard,
  Network,
  Scale,
  Server,
  ShieldAlert,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatCourseDuration } from "@/lib/format";
import type { HomeViewData } from "@/lib/home-view";
import { RichText } from "./RichText";
import { HeroSideDecor, PageSideRails } from "./HomeSideDecor";

const ROLE_ACCENT: Record<string, { iconBg: string; bar: string; hover: string }> = {
  violet: {
    iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    bar: "bg-violet-500",
    hover: "hover:border-violet-500/60 hover:shadow-[0_12px_32px_-12px_rgba(139,92,246,0.22)]",
  },
  emerald: {
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
    hover: "hover:border-emerald-500/60 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.22)]",
  },
  rose: {
    iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
    bar: "bg-rose-500",
    hover: "hover:border-rose-500/60 hover:shadow-[0_12px_32px_-12px_rgba(244,63,94,0.22)]",
  },
  cyan: {
    iconBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
    bar: "bg-cyan-500",
    hover: "hover:border-cyan-500/60 hover:shadow-[0_12px_32px_-12px_rgba(6,182,212,0.22)]",
  },
  amber: {
    iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
    hover: "hover:border-amber-500/60 hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.22)]",
  },
  blue: {
    iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    bar: "bg-blue-500",
    hover: "hover:border-blue-500/60 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.22)]",
  },
  fuchsia: {
    iconBg: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400",
    bar: "bg-fuchsia-500",
    hover: "hover:border-fuchsia-500/60 hover:shadow-[0_12px_32px_-12px_rgba(217,70,239,0.22)]",
  },
  slate: {
    iconBg: "bg-slate-500/15 text-slate-600 dark:text-slate-400",
    bar: "bg-slate-500",
    hover: "hover:border-slate-500/60",
  },
};

const TOPIC_ACCENT: Record<string, { badge: string; hover: string; dot: string; bar: string }> = {
  violet: {
    badge: "bg-violet-500/12 text-violet-700 dark:text-violet-300",
    hover: "hover:border-violet-500/55 hover:shadow-[0_12px_32px_-12px_rgba(139,92,246,0.2)]",
    dot: "bg-violet-500",
    bar: "bg-violet-500",
  },
  emerald: {
    badge: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    hover: "hover:border-emerald-500/55 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.22)]",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
  amber: {
    badge: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
    hover: "hover:border-amber-500/55 hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.2)]",
    dot: "bg-amber-500",
    bar: "bg-amber-500",
  },
  blue: {
    badge: "bg-blue-500/12 text-blue-700 dark:text-blue-300",
    hover: "hover:border-blue-500/55 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.2)]",
    dot: "bg-blue-500",
    bar: "bg-blue-500",
  },
  teal: {
    badge: "bg-teal-500/12 text-teal-700 dark:text-teal-300",
    hover: "hover:border-teal-500/55 hover:shadow-[0_12px_32px_-12px_rgba(20,184,166,0.2)]",
    dot: "bg-teal-500",
    bar: "bg-teal-500",
  },
  cyan: {
    badge: "bg-cyan-500/12 text-cyan-700 dark:text-cyan-300",
    hover: "hover:border-cyan-500/55 hover:shadow-[0_12px_32px_-12px_rgba(6,182,212,0.2)]",
    dot: "bg-cyan-500",
    bar: "bg-cyan-500",
  },
  indigo: {
    badge: "bg-indigo-500/12 text-indigo-700 dark:text-indigo-300",
    hover: "hover:border-indigo-500/55 hover:shadow-[0_12px_32px_-12px_rgba(99,102,241,0.2)]",
    dot: "bg-indigo-500",
    bar: "bg-indigo-500",
  },
  sky: {
    badge: "bg-sky-500/12 text-sky-700 dark:text-sky-300",
    hover: "hover:border-sky-500/55 hover:shadow-[0_12px_32px_-12px_rgba(14,165,233,0.2)]",
    dot: "bg-sky-500",
    bar: "bg-sky-500",
  },
  slate: {
    badge: "bg-slate-500/12 text-slate-700 dark:text-slate-300",
    hover: "hover:border-slate-500/55 hover:shadow-[0_12px_32px_-12px_rgba(100,116,139,0.2)]",
    dot: "bg-slate-500",
    bar: "bg-slate-500",
  },
  rose: {
    badge: "bg-rose-500/12 text-rose-700 dark:text-rose-300",
    hover: "hover:border-rose-500/55 hover:shadow-[0_12px_32px_-12px_rgba(244,63,94,0.2)]",
    dot: "bg-rose-500",
    bar: "bg-rose-500",
  },
};

type PreviewLangKey = "c" | "rust" | "csharp";

interface CodeToken {
  text: string;
  cls: string;
}

interface MemoryPreviewTab {
  key: PreviewLangKey;
  label: string;
  file: string;
  regionLabel: string;
  regionCls: string;
  dotCls: string;
  statusCls: string;
  statusText: string;
  cells: { addr: string; val: string; highlight?: boolean }[];
  lines: CodeToken[][];
}

const MEMORY_PREVIEW_TABS: MemoryPreviewTab[] = [
  {
    key: "c",
    label: "C (Manual)",
    file: "buffer.c",
    regionLabel: "Heap · malloc/free",
    regionCls: "border-amber-500/35 bg-amber-500/10 text-amber-300",
    dotCls: "bg-amber-400",
    statusCls: "text-amber-300",
    statusText: "Manual Control · Guard against leaks & dangling ptrs",
    cells: [
      { addr: "0x00", val: "42", highlight: true },
      { addr: "0x04", val: "00" },
      { addr: "0x08", val: "00" },
      { addr: "0x0C", val: "free" },
    ],
    lines: [
      [
        { text: "int ", cls: "text-sky-400" },
        { text: "*buf", cls: "text-slate-100" },
        { text: " = ", cls: "text-slate-400" },
        { text: "malloc", cls: "text-amber-300" },
        { text: "(", cls: "text-slate-400" },
        { text: "4", cls: "text-emerald-300" },
        { text: " * ", cls: "text-slate-400" },
        { text: "sizeof", cls: "text-sky-400" },
        { text: "(", cls: "text-slate-400" },
        { text: "int", cls: "text-sky-400" },
        { text: "));", cls: "text-slate-400" },
      ],
      [
        { text: "if ", cls: "text-violet-400" },
        { text: "(!buf) ", cls: "text-slate-200" },
        { text: "return", cls: "text-violet-400" },
        { text: " -1;", cls: "text-emerald-300" },
      ],
      [],
      [
        { text: "buf[", cls: "text-slate-200" },
        { text: "0", cls: "text-emerald-300" },
        { text: "] = ", cls: "text-slate-400" },
        { text: "42", cls: "text-emerald-300" },
        { text: ";", cls: "text-slate-400" },
        { text: "  // raw write to heap", cls: "text-slate-500" },
      ],
      [
        { text: "printf", cls: "text-amber-300" },
        { text: "(", cls: "text-slate-400" },
        { text: "\"%d\\n\"", cls: "text-teal-300" },
        { text: ", buf[0]);", cls: "text-slate-200" },
      ],
      [],
      [
        { text: "free", cls: "text-rose-400" },
        { text: "(buf);", cls: "text-slate-200" },
        { text: "      // forget → leak!", cls: "text-slate-500" },
      ],
      [
        { text: "buf = ", cls: "text-slate-200" },
        { text: "NULL", cls: "text-amber-300" },
        { text: ";", cls: "text-slate-400" },
        { text: "      // avoid dangling ptr", cls: "text-slate-500" },
      ],
    ],
  },
  {
    key: "rust",
    label: "Rust (Ownership)",
    file: "buffer.rs",
    regionLabel: "Owned · Box<[i32; 4]>",
    regionCls: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
    dotCls: "bg-emerald-400",
    statusCls: "text-emerald-300",
    statusText: "Memory Safe at Compile Time · 0ms GC Pause",
    cells: [
      { addr: "0x00", val: "42", highlight: true },
      { addr: "0x04", val: "00" },
      { addr: "0x08", val: "00" },
      { addr: "0x0C", val: "drop" },
    ],
    lines: [
      [
        { text: "fn ", cls: "text-violet-400" },
        { text: "process_buffer", cls: "text-amber-300" },
        { text: "() {", cls: "text-slate-400" },
      ],
      [
        { text: "    let mut ", cls: "text-violet-400" },
        { text: "buf", cls: "text-slate-100" },
        { text: " = ", cls: "text-slate-400" },
        { text: "Box", cls: "text-cyan-300" },
        { text: "::", cls: "text-slate-400" },
        { text: "new", cls: "text-amber-300" },
        { text: "([", cls: "text-slate-400" },
        { text: "0i32", cls: "text-emerald-300" },
        { text: "; ", cls: "text-slate-400" },
        { text: "4", cls: "text-emerald-300" },
        { text: "]);", cls: "text-slate-400" },
      ],
      [],
      [
        { text: "    buf[", cls: "text-slate-200" },
        { text: "0", cls: "text-emerald-300" },
        { text: "] = ", cls: "text-slate-400" },
        { text: "42", cls: "text-emerald-300" },
        { text: ";", cls: "text-slate-400" },
        { text: "  // exclusive owner", cls: "text-slate-500" },
      ],
      [
        { text: "    println!", cls: "text-amber-300" },
        { text: "(", cls: "text-slate-400" },
        { text: "\"{}\"", cls: "text-teal-300" },
        { text: ", buf[0]);", cls: "text-slate-200" },
      ],
      [],
      [
        { text: "    // drop(buf) inserted automatically", cls: "text-emerald-400/80" },
      ],
      [
        { text: "} ", cls: "text-slate-400" },
        { text: "// zero runtime cost · no double-free", cls: "text-slate-500" },
      ],
    ],
  },
  {
    key: "csharp",
    label: "C# (Managed GC)",
    file: "Buffer.cs",
    regionLabel: "Stack · Span<int>",
    regionCls: "border-cyan-500/35 bg-cyan-500/10 text-cyan-300",
    dotCls: "bg-cyan-400",
    statusCls: "text-cyan-300",
    statusText: "Managed Safety · 0 B Heap Alloc via Span<T>",
    cells: [
      { addr: "sp+0", val: "42", highlight: true },
      { addr: "sp+4", val: "00" },
      { addr: "sp+8", val: "00" },
      { addr: "sp+C", val: "pop" },
    ],
    lines: [
      [
        { text: "void ", cls: "text-sky-400" },
        { text: "ProcessBuffer", cls: "text-amber-300" },
        { text: "()", cls: "text-slate-400" },
      ],
      [
        { text: "{", cls: "text-slate-400" },
      ],
      [
        { text: "    Span", cls: "text-cyan-300" },
        { text: "<", cls: "text-slate-400" },
        { text: "int", cls: "text-sky-400" },
        { text: "> buf = ", cls: "text-slate-200" },
        { text: "stackalloc ", cls: "text-violet-400" },
        { text: "int", cls: "text-sky-400" },
        { text: "[", cls: "text-slate-400" },
        { text: "4", cls: "text-emerald-300" },
        { text: "];", cls: "text-slate-400" },
      ],
      [
        { text: "    buf[", cls: "text-slate-200" },
        { text: "0", cls: "text-emerald-300" },
        { text: "] = ", cls: "text-slate-400" },
        { text: "42", cls: "text-emerald-300" },
        { text: ";", cls: "text-slate-400" },
        { text: "  // bounds-checked", cls: "text-slate-500" },
      ],
      [
        { text: "    Console.", cls: "text-cyan-300" },
        { text: "WriteLine", cls: "text-amber-300" },
        { text: "(buf[0]);", cls: "text-slate-200" },
      ],
      [],
      [
        { text: "    // zero GC pressure · safe by default", cls: "text-cyan-400/80" },
      ],
      [
        { text: "}", cls: "text-slate-400" },
      ],
    ],
  },
];

function getRoleIcon(icon: string) {
  switch (icon) {
    case "Server":
      return Server;
    case "Cpu":
      return Cpu;
    case "ShieldAlert":
      return ShieldAlert;
    case "Network":
      return Network;
    case "Compass":
      return Compass;
    case "Layers":
      return Layers;
    case "Brain":
      return Brain;
    case "Workflow":
      return Workflow;
    default:
      return Briefcase;
  }
}

export function HomeClient({ data }: { data: HomeViewData }) {
  const { lang, lessonStatus, mounted } = useApp();
  const { roles, courses, counts } = data;
  const liveRoles = counts.liveRoles;

  const [activeLang, setActiveLang] = useState<PreviewLangKey>("rust");
  const currentTab =
    MEMORY_PREVIEW_TABS.find((t) => t.key === activeLang) ?? MEMORY_PREVIEW_TABS[1];

  return (
    <div className="relative overflow-x-clip space-y-20 pb-24">
      {/* Split Aurora Hero */}
      <section className="hero-aurora relative overflow-x-clip border-b border-[var(--border)]">
        {/* Subtle dot grid texture */}
        <div
          aria-hidden="true"
          className="viz-grid pointer-events-none absolute inset-0 opacity-45 dark:opacity-35 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
        />

        {/* Subtle side stickers only on ultrawide monitors */}
        <div className="hidden min-[1840px]:block opacity-60">
          <HeroSideDecor />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-16">
            {/* Left Column: Typography + CTAs + Trust Strip */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-3.5 py-1.5 text-[13px] font-medium text-emerald-700 backdrop-blur-sm dark:text-emerald-300"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  বাংলা + English · {counts.courses} Courses · {counts.lessons} Interactive Lessons
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 }}
                className="text-3xl font-bold leading-[1.28] text-[var(--text)] sm:text-5xl"
              >
                {lang === "bn" ? (
                  <>
                    সিস্টেমস ও CS শেখো হাতে-কলমে —{" "}
                    <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                      বাইট থেকে সিস্টেম আর্কিটেকচার পর্যন্ত
                    </span>
                  </>
                ) : (
                  <>
                    Master CS &amp; Systems by doing —{" "}
                    <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                      from bare bytes to architecture
                    </span>
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="max-w-[56ch] text-[16px] leading-[1.8] text-[var(--text-muted)] sm:text-[17px]"
              >
                {lang === "bn"
                  ? "পয়েন্টার ও মেমোরি সেফটি থেকে .NET API, SQL টিউনিং ও AI সিকিউরিটি — লাইভ ভিজ্যুয়ালাইজার ও C / Rust / C# কোড তুলনাসহ বাংলা ও English-এ।"
                  : "From pointers and memory safety to .NET APIs, SQL tuning, and AI security — with live visualizers and side-by-side C, Rust, and C# code."}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-[15px] font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-500 hover:shadow-emerald-500/30"
                >
                  <span>Start Learning »</span>
                </Link>
                <Link
                  href="/practice"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 px-5 py-3 text-[15px] font-semibold text-[var(--text)] shadow-sm transition hover:border-emerald-500/50 hover:bg-[var(--surface-alt)]"
                >
                  <FlaskConical className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  <span>Open Coding Arena</span>
                </Link>
                <Link
                  href="/roles"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-[15px] font-semibold text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)]/70 hover:text-[var(--text)]"
                >
                  <Briefcase className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Career Roles</span>
                </Link>
              </motion.div>

              {/* Compact Trust Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.18 }}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border)]/80 pt-5 text-[13.5px] font-medium text-[var(--text-muted)]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                  42 Visualizers
                </span>
                <span aria-hidden="true" className="text-[var(--border)]">·</span>
                <span>{counts.exercises} IDE Problems</span>
                <span aria-hidden="true" className="text-[var(--border)]">·</span>
                <span>6 War-Rooms</span>
                <span aria-hidden="true" className="text-[var(--border)]">·</span>
                <span className="text-emerald-600 dark:text-emerald-400">Free Forever</span>
              </motion.div>
            </div>

            {/* Right Column: Interactive Live 3-Language Preview Showcase Card */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="relative hidden lg:block"
            >
              {/* Soft outer emerald-cyan aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-teal-400/10 to-cyan-500/20 blur-2xl"
              />

              {/* Gradient border wrapper */}
              <div className="relative rounded-2xl bg-gradient-to-br from-emerald-500/45 via-slate-500/25 to-cyan-500/40 p-[1px] shadow-2xl shadow-slate-950/30">
                <div className="overflow-hidden rounded-[15px] bg-[#1e1e1e] text-[#eff1f6]">
                  {/* Window Chrome */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#282828] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
                      <span className="ml-2.5 font-mono-code text-[12px] text-slate-400">
                        {currentTab.file}
                      </span>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[11px] font-medium ${currentTab.regionCls}`}
                    >
                      {currentTab.regionLabel}
                    </span>
                  </div>

                  {/* Interactive Language Tabs */}
                  <div
                    role="tablist"
                    aria-label="Compare memory models across C, Rust, and C#"
                    className="flex items-center gap-1 border-b border-white/[0.08] bg-[#222222] px-3 pt-2"
                  >
                    {MEMORY_PREVIEW_TABS.map((tab) => {
                      const active = tab.key === activeLang;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveLang(tab.key)}
                          className={`relative rounded-t-lg px-3.5 py-2 font-mono-code text-[12px] font-semibold transition cursor-pointer ${
                            active
                              ? "text-white"
                              : "text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-preview-active-tab"
                              transition={{ type: "spring", stiffness: 420, damping: 32 }}
                              className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                            />
                          )}
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Code Canvas */}
                  <div className="min-h-[228px] px-4 py-4 font-mono-code text-[13px] leading-[1.75]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentTab.key}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="space-y-0.5"
                      >
                        {currentTab.lines.map((line, idx) => (
                          <div key={idx} className="flex items-start gap-4">
                            <span className="w-5 shrink-0 select-none text-right text-[12px] text-slate-600">
                              {idx + 1}
                            </span>
                            <span className="whitespace-pre">
                              {line.length === 0
                                ? "\u00A0"
                                : line.map((tok, tIdx) => (
                                    <span key={tIdx} className={tok.cls}>
                                      {tok.text}
                                    </span>
                                  ))}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Compact Live Memory Cells Strip */}
                  <div className="border-t border-white/[0.08] bg-[#222222] px-4 py-3">
                    <div className="grid grid-cols-4 gap-2">
                      {currentTab.cells.map((cell, i) => (
                        <motion.div
                          key={`${currentTab.key}-${cell.addr}-${i}`}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.035 }}
                          className={`rounded-lg border px-2.5 py-1.5 text-center font-mono-code ${
                            cell.highlight
                              ? "border-emerald-400/45 bg-emerald-500/12 text-emerald-300"
                              : "border-white/[0.08] bg-white/[0.03] text-slate-300"
                          }`}
                        >
                          <div className="text-[10px] text-slate-500">{cell.addr}</div>
                          <div className="text-[12px] font-semibold">{cell.val}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Animated Bottom Status Bar */}
                  <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[#1a1a1a] px-4 py-2.5 text-[12px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentTab.key}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        className="flex items-center gap-2 font-mono-code"
                      >
                        <span className={`h-2 w-2 rounded-full ${currentTab.dotCls} animate-pulse`} />
                        <span className={currentTab.statusCls}>{currentTab.statusText}</span>
                      </motion.div>
                    </AnimatePresence>

                    <Link
                      href="/lessons/memory-safety-models?course=os-memory"
                      className="shrink-0 font-semibold text-emerald-400 transition hover:text-emerald-300 hover:underline"
                    >
                      Try Interactive Visualizer →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Homepage Sections */}
      <div className="relative space-y-20">
        {/* Keep side rails subtle and only on ultrawide monitors so 1440px stays razor-clean */}
        <div className="hidden min-[1840px]:block opacity-70" aria-hidden="true">
          <PageSideRails />
        </div>

        {/* Section 1: Structured Interactive Courses */}
        <section className="relative z-10 mx-auto max-w-[1360px] space-y-7 px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <Code2 className="h-4 w-4" />
                INTERACTIVE COURSES
              </div>
              <h2 className="text-2xl font-bold leading-[1.3] sm:text-3xl">
                {lang === "bn"
                  ? `ইন্টারেক্টিভ কোর্সসমূহ (${counts.courses}টি কোর্স)`
                  : `Structured Interactive Courses (${counts.courses} Courses)`}
              </h2>
              <p className="max-w-2xl text-[15px] leading-[1.7] text-[var(--text-muted)]">
                {lang === "bn"
                  ? "মডিউল-ভিত্তিক সিলেবাস, ইন্টারেক্টিভ ভিজ্যুয়ালাইজার, কুইজ ও লাইভ অগ্রগতিসহ নিজের গতিতে শেখো।"
                  : "Module-by-module syllabi with interactive visualizers, quizzes, and live progress tracking."}
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-emerald-600 transition hover:text-emerald-500 hover:underline dark:text-emerald-400"
            >
              {lang === "bn" ? "সব কোর্স দেখো" : "Explore all courses"} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {courses.slice(0, 12).map((course) => {
              const st = TOPIC_ACCENT[course.accent] ?? TOPIC_ACCENT.emerald;
              const slugs = course.lessonSlugs;
              const doneCount = mounted ? slugs.filter((s) => lessonStatus[s] === "done").length : 0;
              const total = slugs.length;
              const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
              return (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className={`group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-200 hover:-translate-y-0.5 ${st.hover}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${st.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {course.level}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-code text-[12px] font-medium text-[var(--text-muted)]">
                        <Clock className="h-3.5 w-3.5" />
                        {formatCourseDuration(course.totalMinutes, lang)}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[16px] font-bold leading-[1.4] text-[var(--text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      <RichText text={course.title[lang]} />
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[14px] leading-[1.68] text-[var(--text-muted)]">
                      <RichText text={course.tagline[lang]} />
                    </p>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-3.5">
                    <div className="flex items-center justify-between font-mono-code text-[12px] font-medium text-[var(--text-muted)]">
                      <span>
                        {course.moduleCount}M · {course.lessonCount}L · {course.quizCount}Q
                      </span>
                      <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[12px] font-medium">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          {doneCount}/{total}
                        </span>
                        <span className="font-mono-code font-semibold text-emerald-600 dark:text-emerald-400">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                        <div
                          className={`h-full rounded-full ${st.bar} transition-all duration-300`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Section 2: Career Role Roadmaps */}
        <section className="relative z-10 mx-auto max-w-[1360px] space-y-7 px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                <Briefcase className="h-4 w-4" />
                CAREER PATHS
              </div>
              <h2 className="text-2xl font-bold leading-[1.3] sm:text-3xl">
                {lang === "bn"
                  ? `গ্লোবাল ক্যারিয়ার রোডম্যাপ (${liveRoles}টি রোল)`
                  : `Global Career Roadmaps (${liveRoles} Roles)`}
              </h2>
              <p className="max-w-2xl text-[15px] leading-[1.7] text-[var(--text-muted)]">
                {lang === "bn"
                  ? "Absolute Zero → Junior → Mid → Senior → Staff → Principal → Distinguished/Fellow — সব ৩১টি roadmap.sh রোল ও স্পেশালাইজেশন।"
                  : "Absolute Zero → Junior → Mid → Senior → Staff → Principal → Distinguished/Fellow across all 31 roadmap.sh roles & specializations."}
              </p>
            </div>
            <Link
              href="/roles"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-cyan-600 transition hover:text-cyan-500 hover:underline dark:text-cyan-400"
            >
              {lang === "bn" ? "সব রোল দেখো" : "Filter all roles"} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.slice(0, 8).map((role) => {
              const st = ROLE_ACCENT[role.accent] ?? ROLE_ACCENT.emerald;
              const Icon = getRoleIcon(role.icon);
              const slugs = role.lessonSlugs;
              const doneCount = mounted ? slugs.filter((s) => lessonStatus[s] === "done").length : 0;
              const pct = slugs.length > 0 ? Math.round((doneCount / slugs.length) * 100) : 0;
              const isLive = role.status === "live";

              return (
                <Link
                  key={role.slug}
                  href={isLive ? `/roles/${role.slug}` : "/roles"}
                  className={`group flex h-full flex-col justify-between rounded-2xl border bg-[var(--surface)] p-5 transition duration-200 ${
                    isLive
                      ? `border-[var(--border)] hover:-translate-y-0.5 ${st.hover}`
                      : "border-dashed border-[var(--border)] opacity-85 hover:border-amber-500/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${st.iconBg}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      {isLive ? (
                        <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          LIVE
                        </span>
                      ) : (
                        <span className="rounded-full bg-amber-500/12 px-2.5 py-0.5 text-[12px] font-semibold text-amber-600 dark:text-amber-400">
                          {lang === "bn" ? "শীঘ্রই" : "SOON"}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-[16px] font-bold leading-[1.4] text-[var(--text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      <RichText text={role.title[lang]} />
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.68] text-[var(--text-muted)]">
                      <RichText text={role.tagline[lang]} />
                    </p>
                  </div>

                  {isLive ? (
                    <div className="mt-5 space-y-1.5 border-t border-[var(--border)] pt-3.5">
                      <div className="flex items-center justify-between text-[12px] font-medium">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          {doneCount}/{slugs.length}
                        </span>
                        <span className="font-mono-code font-semibold text-emerald-600 dark:text-emerald-400">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                        <div
                          className={`h-full rounded-full ${st.bar} transition-all duration-300`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 border-t border-[var(--border)] pt-3.5 text-[13px] font-semibold text-amber-600 dark:text-amber-400">
                      {lang === "bn" ? "প্রিভিউ রোডম্যাপ →" : "Preview planned path →"}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Section 3: Engineering Paths Comparison */}
        <section className="relative z-10 mx-auto max-w-[1360px] space-y-7 px-5 sm:px-8 lg:px-10">
          <div className="space-y-2 text-center">
            <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Scale className="h-4 w-4" />
              ENGINEERING PATHS
            </div>
            <h2 className="text-2xl font-bold leading-[1.3] sm:text-3xl">
              {lang === "bn"
                ? ".NET টপ-লেভেল ইঞ্জিনিয়ার বনাম সিস্টেম আর্কিটেক্ট"
                : ".NET Top-Level Engineer vs System Architect"}
            </h2>
            <p className="mx-auto max-w-2xl text-[15px] leading-[1.7] text-[var(--text-muted)]">
              {lang === "bn"
                ? "অনেকেই এই দুই রোলের পার্থক্য নিয়ে দ্বিধায় থাকেন — সহজ ভাষায় জেনে নাও দুজন আসলে কী করেন।"
                : "A common question for growing developers: what separates deep specialist mastery from architecture ownership?"}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-violet-500/30 bg-violet-500/[0.04] p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/18 text-violet-600 dark:text-violet-300">
                  <Server className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[18px] font-bold leading-[1.35]">
                    {lang === "bn" ? ".NET টপ-লেভেল ইঞ্জিনিয়ার" : ".NET Top-Level Engineer"}
                  </h3>
                  <span className="font-mono-code text-[12px] font-semibold text-violet-600 dark:text-violet-400">
                    {lang === "bn" ? "গভীর স্পেশালিস্ট (Depth)" : "DEEP SPECIALIST (DEPTH)"}
                  </span>
                </div>
              </div>
              <p className="text-[15px] leading-[1.78] text-[var(--text-muted)]">
                <RichText
                  text={
                    lang === "bn"
                      ? "একটি নির্দিষ্ট রেসিং কারের **মাস্টার ইঞ্জিন মেকানিক**। তিনি C#/.NET দিয়ে একটি সার্ভিসকে সর্বোচ্চ দ্রুত, নিরাপদ ও নির্ভুলভাবে বানান এবং টিউন করেন।"
                      : "The **master engine builder** for one high-performance service. They tune C#/.NET internals until a single backend runs blazingly fast and rock-solid."
                  }
                />
              </p>
              <ul className="space-y-2 text-[14.5px] leading-[1.68]">
                {(lang === "bn"
                  ? [
                      "CLR মেমোরি, GC প্রেসার ও `struct`/`class` অপটিমাইজেশন",
                      "ASP.NET Core middleware ও DI captive dependency সমাধান",
                      "EF Core, SQL ইনডেক্স টিউনিং ও N+1 কোয়েরি নির্মূল",
                      "থ্রেড-সেফ কনকারেন্সি, async/await ও OWASP API ডিফেন্স",
                    ]
                  : [
                      "CLR memory, GC pressure & `struct`/`class` allocation tuning",
                      "ASP.NET Core middleware & preventing DI captive dependencies",
                      "EF Core, SQL index tuning & killing N+1 queries",
                      "Thread-safe concurrency, async/await & OWASP API hardening",
                    ]
                ).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-violet-500" />
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/roles/dotnet-backend-developer"
                className="inline-flex items-center gap-1.5 pt-1 text-[14px] font-semibold text-violet-600 transition hover:underline dark:text-violet-400"
              >
                {lang === "bn" ? ".NET রোডম্যাপ দেখো" : "Open .NET Roadmap"} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.04] p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/18 text-amber-600 dark:text-amber-300">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[18px] font-bold leading-[1.35]">
                    {lang === "bn" ? "সিস্টেম আর্কিটেক্ট" : "System Architect"}
                  </h3>
                  <span className="font-mono-code text-[12px] font-semibold text-amber-600 dark:text-amber-400">
                    {lang === "bn" ? "সমগ্র সিস্টেমের ডিজাইনার (Trade-offs)" : "BIG-PICTURE DESIGNER (TRADE-OFFS)"}
                  </span>
                </div>
              </div>
              <p className="text-[15px] leading-[1.78] text-[var(--text-muted)]">
                <RichText
                  text={
                    lang === "bn"
                      ? "পুরো **হাইওয়ে ও ট্রাফিক নেটওয়ার্কের ডিজাইনার**। তিনি ঠিক করেন একাধিক সার্ভিস, ডেটাবেস, সিকিউরিটি বাউন্ডারি ও টিম কীভাবে বছরের পর বছর একসাথে স্কেল করবে।"
                      : "The **highway network designer**. They decide how multiple services, databases, security boundaries, and teams evolve together over 3–5 years."
                  }
                />
              </p>
              <ul className="space-y-2 text-[14.5px] leading-[1.68]">
                {(lang === "bn"
                  ? [
                      "DDD Bounded Context দিয়ে পরিষ্কার সার্ভিস ও টিম বাউন্ডারি নির্ধারণ",
                      "স্টোরেজ ও ডিস্ট্রিবিউটেড ট্রেড-অফ (B-Tree বনাম LSM, CAP/PACELC)",
                      "ফেইলিউর আইসোলেশন, ব্যাকপ্রেশার ও Zero Trust বাউন্ডারি ডিজাইন",
                      "সিম্পলিসিটি ধরে রেখে দীর্ঘমেয়াদি মেইনটেন্যান্স খরচ কমানো",
                    ]
                  : [
                      "DDD Bounded Contexts for clean service & team boundaries",
                      "Storage & distributed trade-offs (B-Tree vs LSM, CAP/PACELC)",
                      "Failure isolation, backpressure & Zero Trust security boundaries",
                      "Balancing simplicity vs flexibility to cut maintenance cost",
                    ]
                ).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-amber-500" />
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/roles/system-architect"
                className="inline-flex items-center gap-1.5 pt-1 text-[14px] font-semibold text-amber-600 transition hover:underline dark:text-amber-400"
              >
                {lang === "bn" ? "System Architect রোডম্যাপ দেখো" : "Open Architect Roadmap"}{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Section 4: Quick Access Strip */}
        <section className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/practice",
                icon: FlaskConical,
                title: {
                  bn: `${counts.exercises}টি প্র্যাকটিস চ্যালেঞ্জ`,
                  en: `${counts.exercises} Practice Challenges`,
                },
                desc: {
                  bn: "Mystery Triage ও IDE মোডে আসল ডিবাগিং ও সিকিউরিটি চিন্তা।",
                  en: "Train real debugging instincts in Mystery Triage & IDE mode.",
                },
              },
              {
                href: "/projects",
                icon: FolderGit2,
                title: {
                  bn: `${counts.projects}টি পোর্টফোলিও ব্লুপ্রিন্ট`,
                  en: `${counts.projects} Portfolio Blueprints`,
                },
                desc: {
                  bn: "অভিজ্ঞতা ছাড়াই দক্ষতা প্রমাণের GitHub প্রজেক্ট।",
                  en: "Shippable proof-of-work projects with checklists.",
                },
              },
              {
                href: "/dashboard",
                icon: LayoutDashboard,
                title: { bn: "পার্সোনাল ড্যাশবোর্ড", en: "Personal Dashboard" },
                desc: {
                  bn: "স্ট্রিক, অগ্রগতি, ব্যাকআপ এবং শেয়ারযোগ্য প্রোফাইল।",
                  en: "Track streaks, progress, JSON backup & public profile.",
                },
              },
              {
                href: "/roadmap",
                icon: Globe2,
                title: { bn: "ইন্টারেক্টিভ প্রিরিকুইজিট ম্যাপ", en: "Interactive Prerequisite Map" },
                desc: {
                  bn: "ধাপে ধাপে শেখার ভিজ্যুয়াল ম্যাপ ও Cloud Progress Sync।",
                  en: "Cloud Progress Sync across devices + interactive topic map.",
                },
              },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <Link
                  key={i}
                  href={f.href}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-500/55 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.2)]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 flex items-center justify-between text-[16px] font-bold leading-[1.35] group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    <span>{f.title[lang]}</span>
                    <ArrowRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.68] text-[var(--text-muted)]">
                    <RichText text={f.desc[lang]} />
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
