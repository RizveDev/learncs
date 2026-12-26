"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Scale, Gauge, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface Preset {
  id: string;
  label: { bn: string; en: string };
  consistency: number;
  flexibility: number;
  throughput: number;
}

const PRESETS: Preset[] = [
  {
    id: "banking",
    label: { bn: "Banking Ledger", en: "Banking Ledger" },
    consistency: 92,
    flexibility: 40,
    throughput: 30,
  },
  {
    id: "social",
    label: { bn: "Social Feed", en: "Social Feed" },
    consistency: 20,
    flexibility: 55,
    throughput: 75,
  },
  {
    id: "analytics",
    label: { bn: "IoT Analytics", en: "IoT Analytics" },
    consistency: 35,
    flexibility: 65,
    throughput: 92,
  },
  {
    id: "mvp",
    label: { bn: "Startup MVP", en: "Startup MVP" },
    consistency: 65,
    flexibility: 15,
    throughput: 25,
  },
];

export function SystemThinkingViz() {
  const { lang } = useApp();
  const [consistency, setConsistency] = useState(65); // 0 = Availability (AP), 100 = Consistency (CP)
  const [flexibility, setFlexibility] = useState(35); // 0 = Simplicity, 100 = Flexibility
  const [throughput, setThroughput] = useState(40); // 0 = Low Latency, 100 = Max Throughput

  // Derived System Outcomes
  const complexityScore = Math.round(
    0.45 * flexibility + 0.3 * consistency + 0.25 * throughput
  );
  const maintenanceRisk =
    complexityScore >= 72 ? "high" : complexityScore >= 46 ? "balanced" : "low";

  // Select dominant feedback loop dynamically based on slider tensions
  const isAbstractionLoop = flexibility >= 65;
  const isQueueLoop = throughput >= 65 && consistency <= 55;

  const capOutcome =
    consistency >= 65
      ? {
          title: lang === "bn" ? "Strong Consistency (CP)" : "Strong Consistency (CP)",
          detail:
            lang === "bn"
              ? "নেটওয়ার্ক ভাগ হলে ভুল ডেটা না দেখাতে সিস্টেম রাইট ব্লক করবে — ব্যাংক ব্যালেন্সের জন্য আদর্শ।"
              : "Rejects stale writes during partitions to keep balances exact — ideal for ledgers.",
        }
      : consistency <= 35
      ? {
          title: lang === "bn" ? "High Availability (AP)" : "High Availability (AP)",
          detail:
            lang === "bn"
              ? "নেটওয়ার্ক সমস্যাতেও সব রিকোয়েস্টের উত্তর দেবে (Eventual Consistency) — সোশ্যাল ফিড বা কার্টের জন্য সেরা।"
              : "Stays responsive during partitions with eventual consistency — ideal for social feeds.",
        }
      : {
          title: lang === "bn" ? "Balanced (Quorum / Read-after-write)" : "Balanced (Quorum)",
          detail:
            lang === "bn"
              ? "বেশিরভাগ অপারেশনে সামঞ্জস্য ও উপলভ্যতার মাঝামাঝি ট্রেড-অফ।"
              : "Middle-ground trade-off tuned per endpoint (e.g., quorum reads/writes).",
        };

  const simpOutcome =
    flexibility <= 35
      ? {
          title: lang === "bn" ? "দ্রুত ডেলিভারি ও কম বাগ" : "Fast Delivery & Fewer Bugs",
          detail:
            lang === "bn"
              ? "Modular Monolith ও সহজ কোড — টিমের সময় বাঁচে, ডিবাগিং সহজ হয়।"
              : "Simple architecture ships fast and minimizes cognitive & maintenance overhead.",
        }
      : flexibility >= 70
      ? {
          title: lang === "bn" ? "উচ্চ এক্সটেনসিবিলিটি (কিন্তু দাম বেশি!)" : "High Extensibility (High Tax!)",
          detail:
            lang === "bn"
              ? "অনেক প্লাগইন/মাইক্রোসার্ভিস থাকায় পরিবর্তন নমনীয়, তবে অপারেশনাল ও মেইনটেন্যান্স খরচ দ্রুত বাড়ে।"
              : "Adapts to future change, but abstractions & distributed glue multiply maintenance cost.",
        }
      : {
          title: lang === "bn" ? "প্র্যাগমাটিক ফ্লেক্সিবিলিটি" : "Pragmatic Flexibility",
          detail:
            lang === "bn"
              ? "যেখানে সত্যিই পরিবর্তন আসে কেবল সেখানেই ইন্টারফেস ও অ্যাবস্ট্রাকশন।"
              : "Uses clean seams where change actually occurs without over-engineering.",
        };

  const perfOutcome =
    throughput >= 65
      ? {
          title: lang === "bn" ? "ব্যাচ থ্রুপুট অগ্রাধিকার" : "Batch Throughput Priority",
          detail:
            lang === "bn"
              ? "কিউ ও ব্যাচিংয়ের ফলে প্রতি সেকেন্ডে লাখ লাখ ইভেন্ট প্রসেস হয়, তবে প্রতিটি রিকোয়েস্টের ল্যাটেন্সি বাড়ে।"
              : "Queues & batching maximize events/sec, at the cost of higher per-item wait time.",
        }
      : throughput <= 35
      ? {
          title: lang === "bn" ? "আল্ট্রা-লো ল্যাটেন্সি" : "Ultra-Low Latency",
          detail:
            lang === "bn"
              ? "সরাসরি সিঙ্ক্রোনাস এক্সিকিউশন — ইউজার তাৎক্ষণিক উত্তর পায়, তবে হঠাৎ ট্রাফিক স্পাইকে ব্যাকপ্রেশার দরকার।"
              : "Direct synchronous path minimizes tail latency, requiring careful load shedding under bursts.",
        }
      : {
          title: lang === "bn" ? "ভারসাম্যপূর্ণ পারফরম্যান্স" : "Balanced Latency & Throughput",
          detail:
            lang === "bn"
              ? "সাধারণ API ও ছোট অ্যাসিঙ্ক জব কিউ-এর সমন্বয়ে ভালো রেসপন্স ও স্কেল।"
              : "Combines snappy API responses with small bounded async queues for background work.",
        };

  const feedbackLoop = isAbstractionLoop
    ? {
        badge: lang === "bn" ? "Reinforcing Loop (R) • জটিলতার ফাঁদ" : "Reinforcing Loop (R) • Complexity Spiral",
        tone: "border-rose-500/50 bg-rose-500/10 text-rose-800 dark:text-rose-200",
        steps:
          lang === "bn"
            ? ["অতিরিক্ত অ্যাবস্ট্রাকশন", "ডিবাগিং ও বোঝা কঠিন", "জরুরি হ্যাক / ওয়ার্কঅ্যারাউন্ড", "মেইনটেন্যান্স খরচ আরও বাড়ে"]
            : ["More abstractions", "Harder to debug", "Quick workarounds", "Maintenance cost spikes"],
        explain:
          lang === "bn"
            ? "প্রতিটি ভবিষ্যৎ-ভিত্তিক ফ্লেক্সিবিলিটি লেয়ার আজকের মেইনটেন্যান্স ট্যাক্স বাড়ায় — 'প্রয়োজনে অ্যাবস্ট্রাক্ট করো, অনুমানে নয়!'"
            : "Over-engineering feeds itself: each speculative layer raises cognitive load and slows every future fix.",
      }
    : isQueueLoop
    ? {
        badge: lang === "bn" ? "Balancing Loop (B) • Backpressure নিয়ন্ত্রণ" : "Balancing Loop (B) • Backpressure Control",
        tone: "border-amber-500/50 bg-amber-500/10 text-amber-800 dark:text-amber-200",
        steps:
          lang === "bn"
            ? ["ট্রাফিক স্পাইক", "কিউ বড় হয় (ল্যাটেন্সি বাড়ে)", "Backpressure / 429 রেট লিমিট", "সিস্টেম স্থিতিশীল থাকে"]
            : ["Traffic spike", "Queue grows (latency rises)", "Backpressure / 429 shed", "System stabilizes"],
        explain:
          lang === "bn"
            ? "বাউন্ডেড কিউ ও ব্যাকপ্রেশার হলো Balancing Loop — যা অতিরিক্ত লোড আটকে পুরো সিস্টেম ক্র্যাশ করা থেকে বাঁচায়।"
            : "Bounded queues and backpressure form a stabilizing feedback loop that protects workers from cascading collapse.",
      }
    : {
        badge: lang === "bn" ? "Balancing Loop (B) • স্বাস্থ্যকর ডেলিভারি" : "Balancing Loop (B) • Healthy Delivery Loop",
        tone: "border-emerald-500/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
        steps:
          lang === "bn"
            ? ["সহজ আর্কিটেকচার", "দ্রুত ফিডব্যাক ও টেস্ট", "ছোট নিরাপদ পরিবর্তন", "কম বাগ ও কম খরচ"]
            : ["Simple design", "Fast feedback & tests", "Safe small changes", "Lower defects & cost"],
        explain:
          lang === "bn"
            ? "সিস্টেম থিংকিংয়ের মূল কথা: 'কোনো নিখুঁত আর্কিটেকচার নেই — আছে শুধু সচেতন ট্রেড-অফ এবং ছোট ফিডব্যাক লুপ।'"
            : "Core systems thinking truth: there are no silver bullets — only conscious trade-offs and tight feedback loops.",
      };

  return (
    <div className="space-y-4">
      {/* Archetype Presets */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-muted)] mr-1">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          {lang === "bn" ? "প্রিসেট:" : "Presets:"}
        </span>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setConsistency(p.consistency);
              setFlexibility(p.flexibility);
              setThroughput(p.throughput);
            }}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors"
          >
            {p.label[lang]}
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
        {[
          {
            id: "sl-cap",
            left: lang === "bn" ? "Availability (AP)" : "Availability (AP)",
            right: lang === "bn" ? "Consistency (CP)" : "Consistency (CP)",
            value: consistency,
            setValue: setConsistency,
            accent: "accent-sky-600",
          },
          {
            id: "sl-flex",
            left: lang === "bn" ? "Simplicity (YAGNI)" : "Simplicity (YAGNI)",
            right: lang === "bn" ? "Flexibility (Abstract)" : "Flexibility (Abstract)",
            value: flexibility,
            setValue: setFlexibility,
            accent: "accent-violet-600",
          },
          {
            id: "sl-perf",
            left: lang === "bn" ? "Low Latency" : "Low Latency",
            right: lang === "bn" ? "Max Throughput" : "Max Throughput",
            value: throughput,
            setValue: setThroughput,
            accent: "accent-emerald-600",
          },
        ].map((sl) => (
          <div key={sl.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[var(--text-muted)]">{sl.left}</span>
              <span className="font-mono-code text-[11px] rounded bg-[var(--surface)] border border-[var(--border)] px-2 py-0.5">
                {sl.value}%
              </span>
              <span className="text-[var(--text-muted)]">{sl.right}</span>
            </div>
            <input
              id={sl.id}
              aria-label={`${sl.left} vs ${sl.right}`}
              type="range"
              min={0}
              max={100}
              value={sl.value}
              onChange={(e) => sl.setValue(Number(e.target.value))}
              className={`w-full cursor-pointer ${sl.accent}`}
            />
          </div>
        ))}
      </div>

      {/* Live Outcomes */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: Scale, data: capOutcome, color: "text-sky-500" },
          { icon: RefreshCw, data: simpOutcome, color: "text-violet-500" },
          { icon: Gauge, data: perfOutcome, color: "text-emerald-500" },
        ].map(({ icon: Icon, data, color }) => (
          <div
            key={data.title}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-1.5"
          >
            <div className="flex items-center gap-1.5 text-xs font-extrabold">
              <Icon className={`h-4 w-4 shrink-0 ${color}`} />
              <span>{data.title}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
              {data.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Complexity Meter */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>
            {lang === "bn"
              ? "অপারেশনাল ও মেইনটেন্যান্স জটিলতা সূচক"
              : "Operational & Maintenance Complexity Index"}
          </span>
          <span
            className={`font-mono-code font-extrabold ${
              maintenanceRisk === "high"
                ? "text-rose-600 dark:text-rose-400"
                : maintenanceRisk === "balanced"
                ? "text-amber-600 dark:text-amber-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {complexityScore} / 100 (
            {maintenanceRisk === "high"
              ? lang === "bn"
                ? "উচ্চ ঝুঁকি"
                : "High Risk"
              : maintenanceRisk === "balanced"
              ? lang === "bn"
                ? "ভারসাম্যপূর্ণ"
                : "Balanced"
              : lang === "bn"
              ? "সহজ"
              : "Simple"}
            )
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
          <motion.div
            animate={{ width: `${complexityScore}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className={`h-full rounded-full ${
              maintenanceRisk === "high"
                ? "bg-rose-500"
                : maintenanceRisk === "balanced"
                ? "bg-amber-500"
                : "bg-emerald-500"
            }`}
          />
        </div>
      </div>

      {/* Dynamic Feedback Loop */}
      <motion.div
        key={feedbackLoop.badge}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-xl border p-4 space-y-2.5 ${feedbackLoop.tone}`}
      >
        <div className="text-xs font-extrabold">{feedbackLoop.badge}</div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
          {feedbackLoop.steps.map((s, i) => (
            <React.Fragment key={s}>
              <span className="rounded-lg bg-[var(--surface)]/90 px-2.5 py-1 text-[var(--text)] border border-[var(--border)]">
                {s}
              </span>
              <span aria-hidden="true">
                {i < feedbackLoop.steps.length - 1 ? "→" : "↻"}
              </span>
            </React.Fragment>
          ))}
        </div>
        <p className="text-xs leading-relaxed opacity-90">{feedbackLoop.explain}</p>
      </motion.div>
    </div>
  );
}
