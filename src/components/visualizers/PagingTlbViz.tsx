"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, HardDrive } from "lucide-react";
import { useApp } from "@/context/AppContext";

type CaseKey = "hit" | "miss" | "fault";

const CASES: Record<
  CaseKey,
  {
    vaddr: string;
    vpn: string;
    offset: string;
    outcome: { bn: string; en: string };
    latency: string;
    color: string;
    icon: typeof CheckCircle2;
    steps: { bn: string; en: string }[];
  }
> = {
  hit: {
    vaddr: "0x0002_0040",
    vpn: "VPN 2",
    offset: "0x040",
    outcome: { bn: "TLB Hit!", en: "TLB Hit!" },
    latency: "~1 ns",
    color: "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    icon: CheckCircle2,
    steps: [
      { bn: "1. Address ভাঙা হলো: VPN 2 + Offset 0x040", en: "1. Split virtual address into VPN 2 + Offset 0x040" },
      { bn: "2. CPU-এর TLB ক্যাশে VPN 2 খুঁজে পাওয়া গেল → Frame #9!", en: "2. TLB cache HIT! VPN 2 → Frame #9 immediately" },
      { bn: "3. Physical Address = Frame #9 + 0x040 (RAM Page Table পড়া লাগেনি!)", en: "3. Access Physical Frame #9 + 0x040 (skipped page table walk!)" },
    ],
  },
  miss: {
    vaddr: "0x0005_0120",
    vpn: "VPN 5",
    offset: "0x120",
    outcome: { bn: "TLB Miss → Page Table Walk", en: "TLB Miss → Page Table Walk" },
    latency: "~100–200 ns",
    color: "border-amber-500 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    icon: AlertTriangle,
    steps: [
      { bn: "1. TLB-তে VPN 5 নেই → TLB Miss!", en: "1. VPN 5 is not in TLB → TLB Miss!" },
      { bn: "2. RAM-এ থাকা Page Table ঘেঁটে পাওয়া গেল → Frame #14 (Valid=1)", en: "2. Hardware walks Page Table in RAM → Frame #14 (Valid=1)" },
      { bn: "3. TLB আপডেট করা হলো যেন পরের বার Hit হয়, তারপর RAM থেকে ডেটা পড়া!", en: "3. TLB refilled with VPN 5 → Frame #14, then read data" },
    ],
  },
  fault: {
    vaddr: "0x0009_0008",
    vpn: "VPN 9",
    offset: "0x008",
    outcome: { bn: "Page Fault → Disk/SSD Load!", en: "Page Fault → Disk/SSD Load!" },
    latency: "~100 µs – 5 ms",
    color: "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    icon: HardDrive,
    steps: [
      { bn: "1. TLB Miss → Page Table চেক → Valid = 0 (RAM-এ নেই!)", en: "1. TLB Miss → Page Table shows Valid = 0 (not in RAM!)" },
      { bn: "2. CPU Trap → OS Page Fault Handler চালু হয় → SSD/Swap থেকে পেজটি RAM-এ আনে (Frame #22)", en: "2. CPU traps to OS → loads page from SSD/swap into RAM Frame #22" },
      { bn: "3. Page Table ও TLB আপডেট করে আটকে থাকা নির্দেশটি আবার চালায়!", en: "3. Updates Page Table & TLB, then retries the instruction" },
    ],
  },
};

export function PagingTlbViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<CaseKey>("hit");
  const c = CASES[mode];
  const Icon = c.icon;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["hit", "miss", "fault"] as CaseKey[]).map((k) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              mode === k
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
            }`}
          >
            {CASES[k].vaddr} ({k === "hit" ? "TLB Hit" : k === "miss" ? "TLB Miss" : "Page Fault"})
          </button>
        ))}
      </div>

      {/* Address split bar */}
      <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-[var(--border)] font-mono-code text-xs">
        <div className="bg-[var(--surface-alt)] p-3 text-center">
          <div className="text-[10px] text-[var(--text-muted)]">Virtual Address</div>
          <div className="mt-1 font-bold">{c.vaddr}</div>
        </div>
        <div className="border-x border-[var(--border)] bg-blue-500/10 p-3 text-center">
          <div className="text-[10px] text-blue-600 dark:text-blue-400">Page # (VPN)</div>
          <div className="mt-1 font-bold">{c.vpn}</div>
        </div>
        <div className="bg-violet-500/10 p-3 text-center">
          <div className="text-[10px] text-violet-600 dark:text-violet-400">Offset (4 KB)</div>
          <div className="mt-1 font-bold">{c.offset}</div>
        </div>
      </div>

      {/* Outcome */}
      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-2xl border-2 p-4 ${c.color}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Icon className="h-5 w-5" />
            <span>{c.outcome[lang]}</span>
          </div>
          <span className="rounded-full bg-[var(--surface)]/80 px-2.5 py-0.5 font-mono-code text-xs font-bold text-[var(--text)]">
            {c.latency}
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {c.steps.map((s, idx) => (
            <div key={idx} className="rounded-lg bg-[var(--surface)]/80 px-3 py-2 text-xs font-medium text-[var(--text)]">
              {s[lang]}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
