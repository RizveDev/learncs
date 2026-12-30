"use client";

import React, { useState } from "react";
import { AlertTriangle, Rocket, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";

type Strategy = "rolling" | "blue-green" | "canary" | "shadow";

const STRATEGY_INFO: Record<
  Strategy,
  { label: string; v2Ratio: number[]; blastBn: string; blastEn: string; rollback: string; cost: string }
> = {
  rolling: {
    label: "Rolling",
    v2Ratio: [2, 5, 8, 10],
    blastBn: "বাগ থাকলে ধাপে ধাপে সবাই আক্রান্ত হয়; mixed v1/v2 একসাথে চলে।",
    blastEn: "Bug spreads gradually across fleet; mixed v1/v2 versions run concurrently.",
    rollback: "Slow (re-roll v1)",
    cost: "1x infra",
  },
  "blue-green": {
    label: "Blue-Green",
    v2Ratio: [0, 10, 10, 10],
    blastBn: "সুইচ করলেই ১০০% ইউজার v2-তে যায় — তবে ১ সেকেন্ডে Blue-এ ফেরা যায়!",
    blastEn: "Instant cutover exposes 100%, but router flip back to Blue is instant.",
    rollback: "Instant (< 1s)",
    cost: "2x infra",
  },
  canary: {
    label: "Canary (5→25→100%)",
    v2Ratio: [1, 3, 6, 10],
    blastBn: "শুরুতে মাত্র ৫–১০% ইউজার দেখে এরর ধরা পড়ে — সবচেয়ে নিরাপদ রোলআউট।",
    blastEn: "Only 5–10% see v2 first; metrics halt rollout before wide impact.",
    rollback: "Fast (< 5s)",
    cost: "~1.1x infra",
  },
  shadow: {
    label: "Shadow / Dark",
    v2Ratio: [0, 0, 0, 0],
    blastBn: "রিয়েল ট্রাফিক মিরর হয়, কিন্তু ইউজার শুধু v1-এর উত্তর দেখে (0% impact!)।",
    blastEn: "Production traffic mirrored to v2 while users only receive v1 responses.",
    rollback: "Zero risk",
    cost: "2x compute",
  },
};

export function DeployRolloutStrategiesViz() {
  const { lang } = useApp();
  const [strategy, setStrategy] = useState<Strategy>("canary");
  const [phase, setPhase] = useState(0);
  const [bugInjected, setBugInjected] = useState(false);

  const info = STRATEGY_INFO[strategy];
  const v2Count = info.v2Ratio[phase] ?? 0;
  const impactedPct = strategy === "shadow" || !bugInjected ? 0 : v2Count * 10;

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
          <Rocket className="h-4 w-4 text-[#40a944]" />
          <span>
            {lang === "bn"
              ? "ডিপ্লয়মেন্ট স্ট্র্যাটেজি ও Blast Radius সিমুলেটর"
              : "Deployment Rollout & Blast Radius Simulator"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setBugInjected((b) => !b)}
          className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer ${
            bugInjected
              ? "border-rose-500 bg-rose-500 text-white"
              : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>
            {bugInjected
              ? lang === "bn"
                ? "v2 বাগ সক্রিয়!"
                : "v2 Bug Active!"
              : lang === "bn"
                ? "v2 এরর স্পাইক দাও"
                : "Inject v2 Bug"}
          </span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(STRATEGY_INFO) as Strategy[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setStrategy(s);
              setPhase(0);
            }}
            className={`rounded-full border px-3 py-1 text-xs font-bold cursor-pointer ${
              strategy === s
                ? "border-[#40a944] bg-[#40a944] text-white"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            {STRATEGY_INFO[s].label}
          </button>
        ))}
      </div>

      {/* 10 Nodes */}
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {Array.from({ length: 10 }).map((_, idx) => {
          const isV2 = idx < v2Count;
          const isBroken = isV2 && bugInjected;
          return (
            <div
              key={idx}
              className={`flex flex-col items-center rounded-lg border py-2 font-mono-code text-xs font-bold transition ${
                isBroken
                  ? "border-rose-500 bg-rose-500/20 text-rose-700 dark:text-rose-300"
                  : isV2
                    ? "border-[#40a944] bg-[#40a944] text-white"
                    : "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300"
              }`}
            >
              <span className="text-[9px] opacity-75">N{idx + 1}</span>
              <span>{strategy === "shadow" && phase > 0 ? "v1+v2" : isV2 ? "v2" : "v1"}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPhase((p) => Math.min(3, p + 1))}
          className="rounded-lg bg-[#40a944] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#369b3d] cursor-pointer"
        >
          {lang === "bn" ? `পরবর্তী ধাপ (${phase + 1}/4)` : `Advance Rollout (${phase + 1}/4)`}
        </button>
        <button
          type="button"
          onClick={() => {
            setPhase(0);
            setBugInjected(false);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" /> Rollback
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">User Impact</div>
          <div className={`mt-0.5 font-mono-code font-bold ${impactedPct > 20 ? "text-rose-500" : "text-[#40a944]"}`}>
            {impactedPct}%
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Rollback</div>
          <div className="mt-0.5 font-bold text-[var(--text)]">{info.rollback}</div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Infra Cost</div>
          <div className="mt-0.5 font-bold text-[var(--text)]">{info.cost}</div>
        </div>
      </div>

      <p className="rounded-lg bg-[var(--surface-alt)] px-3.5 py-2.5 text-xs text-[var(--text-muted)]">
        {lang === "bn" ? info.blastBn : info.blastEn}
      </p>
    </div>
  );
}
