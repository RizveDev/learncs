"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Zap,
  Database,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  Trash2,
  RotateCcw,
  Layers,
  Gauge,
  ArrowRight,
  Clock,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type CircuitState = "closed" | "open" | "half-open";
type OutcomeType = "cache-hit" | "db-miss-cached" | "rate-limited" | "circuit-open" | "db-error";

interface SimEvent {
  id: number;
  outcome: OutcomeType;
  statusCode: number;
  latencyMs: number;
  circuitAfter: CircuitState;
  windowSnapshot: string;
  label: { bn: string; en: string };
  detail: { bn: string; en: string };
}

interface SimState {
  reqSeq: number;
  windowUsed: number;
  cacheWarm: boolean;
  dbHealthy: boolean;
  circuit: CircuitState;
  consecutiveFailures: number;
  counts: {
    cacheHit: number;
    dbMissCached: number;
    rateLimited: number;
    circuitOpen: number;
    dbError: number;
  };
  lastOutcome: OutcomeType | null;
  lastCallout: { bn: string; en: string };
  events: SimEvent[];
}

const RATE_QUOTA = 4;
const FAILURE_THRESHOLD = 2;

const INITIAL_CALLOUT = {
  bn: "নিচের বাটন চাপো — **`Send Request`** বা **`Send 5x Burst`** চালিয়ে দেখো কীভাবে ASP.NET Core-এর **Rate Limiter**, **Output/Redis Cache** এবং **Polly Circuit Breaker** মিলে ট্রাফিক স্পাইক ও DB আউটেজ থেকে API-কে বাঁচায়!",
  en: "Click **`Send Request`** or **`Send 5x Burst`** to watch ASP.NET Core's **Rate Limiter**, **Output/Redis Cache**, and **Polly Circuit Breaker** work together to shield your API during spikes and DB outages!",
};

function createInitialState(): SimState {
  return {
    reqSeq: 0,
    windowUsed: 0,
    cacheWarm: false,
    dbHealthy: true,
    circuit: "closed",
    consecutiveFailures: 0,
    counts: {
      cacheHit: 0,
      dbMissCached: 0,
      rateLimited: 0,
      circuitOpen: 0,
      dbError: 0,
    },
    lastOutcome: null,
    lastCallout: INITIAL_CALLOUT,
    events: [],
  };
}

function stepRequest(prev: SimState): SimState {
  const nextId = prev.reqSeq + 1;

  // Stage 1: ASP.NET Core Rate Limiter (Fixed Window: 4 req / window)
  if (prev.windowUsed >= RATE_QUOTA) {
    const evt: SimEvent = {
      id: nextId,
      outcome: "rate-limited",
      statusCode: 429,
      latencyMs: 1,
      circuitAfter: prev.circuit,
      windowSnapshot: `${prev.windowUsed}/${RATE_QUOTA}`,
      label: { bn: "429 Rate Limited", en: "429 Rate Limited" },
      detail: {
        bn: `উইন্ডো কোটা (${RATE_QUOTA}/${RATE_QUOTA}) শেষ — Cache বা DB ছোঁয়ার আগেই রিজেক্ট!`,
        en: `Window quota (${RATE_QUOTA}/${RATE_QUOTA}) exhausted — rejected before touching Cache or DB!`,
      },
    };
    return {
      ...prev,
      reqSeq: nextId,
      counts: { ...prev.counts, rateLimited: prev.counts.rateLimited + 1 },
      lastOutcome: "rate-limited",
      lastCallout: {
        bn: "**`429 Too Many Requests`!** ASP.NET Core `AddRateLimiter` উইন্ডো কোটা (`4/window`) পূরণ হওয়ায় রিকোয়েস্টটি **পাইপলাইনের শুরুতেই** `1ms`-এ থামিয়ে দিয়েছে — নিচের ক্যাশ ও ডেটাবেস নিরাপদ!",
        en: "**`429 Too Many Requests`!** ASP.NET Core `AddRateLimiter` hit its `4/window` quota and shed excess load in **`1ms`** at the edge — protecting downstream cache and DB!",
      },
      events: [evt, ...prev.events].slice(0, 8),
    };
  }

  const nextWindowUsed = prev.windowUsed + 1;

  // Stage 2: Output / Redis Cache
  if (prev.cacheWarm) {
    const evt: SimEvent = {
      id: nextId,
      outcome: "cache-hit",
      statusCode: 200,
      latencyMs: 3,
      circuitAfter: prev.circuit,
      windowSnapshot: `${nextWindowUsed}/${RATE_QUOTA}`,
      label: { bn: "200 Cache HIT (3ms)", en: "200 Cache HIT (3ms)" },
      detail: {
        bn: "Output/Redis Cache থেকে তাৎক্ষণিক উত্তর — DB কোয়েরি এড়ানো গেছে!",
        en: "Served straight from Output/Redis Cache — zero DB load!",
      },
    };
    return {
      ...prev,
      reqSeq: nextId,
      windowUsed: nextWindowUsed,
      counts: { ...prev.counts, cacheHit: prev.counts.cacheHit + 1 },
      lastOutcome: "cache-hit",
      lastCallout: {
        bn: prev.dbHealthy
          ? "**`200 Cache HIT (3ms)`!** `OutputCache` / Redis-এ ডেটা থাকায় `140ms`-এর DB কল লাগেনি — **~৪৬× দ্রুত রেসপন্স** এবং ডেটাবেসে শূন্য চাপ!"
          : "**`200 Cache HIT (3ms)` — এমনকি DB ডাউন থাকা অবস্থাতেও!** ক্যাশ ওয়ার্ম থাকায় ডাউনস্ট্রিম আউটেজের মধ্যেও ইউজাররা `3ms`-এ সফল রেসপন্স পাচ্ছে!",
        en: prev.dbHealthy
          ? "**`200 Cache HIT (3ms)`!** `OutputCache` / Redis served the payload immediately, skipping the `140ms` DB query — **~46× faster** with zero DB load!"
          : "**`200 Cache HIT (3ms)` — even during a DB outage!** Because the cache is warm, reads keep succeeding in `3ms` without ever touching the failing DB!",
      },
      events: [evt, ...prev.events].slice(0, 8),
    };
  }

  // Stage 3: Polly Circuit Breaker check (Cache was MISS)
  if (prev.circuit === "open") {
    const evt: SimEvent = {
      id: nextId,
      outcome: "circuit-open",
      statusCode: 503,
      latencyMs: 1,
      circuitAfter: "open",
      windowSnapshot: `${nextWindowUsed}/${RATE_QUOTA}`,
      label: { bn: "503 Circuit Open (Fast-Fail 1ms)", en: "503 Circuit Open (Fast-Fail 1ms)" },
      detail: {
        bn: "সার্কিট OPEN — ধীর DB-তে কল না করেই `1ms`-এ Fast-Fail!",
        en: "Circuit is OPEN — fast-failed in `1ms` without hammering failing DB!",
      },
    };
    return {
      ...prev,
      reqSeq: nextId,
      windowUsed: nextWindowUsed,
      counts: { ...prev.counts, circuitOpen: prev.counts.circuitOpen + 1 },
      lastOutcome: "circuit-open",
      lastCallout: {
        bn: "**`503 Circuit Open (Fast-Fail 1ms)`!** Polly Circuit Breaker **OPEN** অবস্থায় আছে — ভাঙা DB-তে অপেক্ষা করে থ্রেডপুল আটকে দেওয়ার বদলে `1ms`-এ ফাস্ট-ফেইল করে API-কে সচল রাখছে। DB ঠিক করে **`Cooldown → Half-Open`** দিয়ে রিকভারি টেস্ট করো!",
        en: "**`503 Circuit Open (Fast-Fail 1ms)`!** Polly's Circuit Breaker is **OPEN**, immediately short-circuiting calls in `1ms` instead of burning threads on `1200ms` DB timeouts. Restore DB health and trigger **`Cooldown → Half-Open`** to probe recovery!",
      },
      events: [evt, ...prev.events].slice(0, 8),
    };
  }

  // Stage 4: Downstream DB call (Circuit is Closed or Half-Open)
  if (prev.dbHealthy) {
    const recoveredFromHalfOpen = prev.circuit === "half-open";
    const evt: SimEvent = {
      id: nextId,
      outcome: "db-miss-cached",
      statusCode: 200,
      latencyMs: 140,
      circuitAfter: "closed",
      windowSnapshot: `${nextWindowUsed}/${RATE_QUOTA}`,
      label: { bn: "200 DB MISS → Cached (140ms)", en: "200 DB MISS → Cached (140ms)" },
      detail: {
        bn: recoveredFromHalfOpen
          ? "Half-Open প্রোব সফল → Circuit CLOSED এবং রেসপন্স ক্যাশড!"
          : "DB থেকে ডেটা এনে Output/Redis Cache-এ সেভ করা হলো।",
        en: recoveredFromHalfOpen
          ? "Half-Open probe succeeded → Circuit CLOSED and response cached!"
          : "Fetched from Downstream DB and populated Output/Redis Cache.",
      },
    };
    return {
      ...prev,
      reqSeq: nextId,
      windowUsed: nextWindowUsed,
      cacheWarm: true,
      circuit: "closed",
      consecutiveFailures: 0,
      counts: { ...prev.counts, dbMissCached: prev.counts.dbMissCached + 1 },
      lastOutcome: "db-miss-cached",
      lastCallout: recoveredFromHalfOpen
        ? {
            bn: "**Half-Open প্রোব সফল → Circuit আবার `CLOSED`!** DB সুস্থ হওয়ায় `200 DB MISS → Cached (140ms)` ফিরল এবং ক্যাশ আবার ওয়ার্ম হয়ে গেল। পরের রিকোয়েস্টগুলো এখন `3ms`-এ ক্যাশ থেকেই সার্ভ হবে!",
            en: "**Half-Open probe succeeded → Circuit is `CLOSED` again!** The DB returned `200 DB MISS → Cached (140ms)` and re-warmed the cache. Subsequent requests will hit cache in `3ms`!",
          }
        : {
            bn: "**`200 DB MISS → Cached (140ms)`!** ক্যাশ খালি থাকায় রিকোয়েস্টটি Polly হয়ে Downstream DB থেকে ডেটা এনে **`Output/Redis Cache`-এ সংরক্ষণ করেছে**। এখন আরেকটি রিকোয়েস্ট পাঠিয়ে দেখো `3ms` Cache HIT হয়!",
            en: "**`200 DB MISS → Cached (140ms)`!** On cache miss, the request passed through Polly to Downstream DB and **cached the result**. Send another request now to see a `3ms` Cache HIT!",
          },
      events: [evt, ...prev.events].slice(0, 8),
    };
  }

  // DB is Failing!
  const nextFailures = prev.consecutiveFailures + 1;
  const trippedOpen = prev.circuit === "half-open" || nextFailures >= FAILURE_THRESHOLD;
  const nextCircuit: CircuitState = trippedOpen ? "open" : "closed";

  const evt: SimEvent = {
    id: nextId,
    outcome: "db-error",
    statusCode: 500,
    latencyMs: 1200,
    circuitAfter: nextCircuit,
    windowSnapshot: `${nextWindowUsed}/${RATE_QUOTA}`,
    label: {
      bn: trippedOpen ? "500 DB Timeout → Circuit OPEN!" : "500 DB Timeout (1200ms)",
      en: trippedOpen ? "500 DB Timeout → Circuit OPEN!" : "500 DB Timeout (1200ms)",
    },
    detail: {
      bn:
        prev.circuit === "half-open"
          ? "Half-Open প্রোব ব্যর্থ — Circuit সাথে সাথে আবার OPEN!"
          : trippedOpen
          ? `পরপর ${nextFailures}/${FAILURE_THRESHOLD} ব্যর্থতা — Polly Circuit Breaker ট্রিপ হয়ে OPEN!`
          : `DB ফেইল (${nextFailures}/${FAILURE_THRESHOLD}) — আর ১টি ব্যর্থতায় Circuit OPEN হবে।`,
      en:
        prev.circuit === "half-open"
          ? "Half-Open probe failed — Circuit snapped straight back to OPEN!"
          : trippedOpen
          ? `${nextFailures}/${FAILURE_THRESHOLD} consecutive failures — Polly tripped Circuit to OPEN!`
          : `DB failed (${nextFailures}/${FAILURE_THRESHOLD}) — 1 more failure trips Circuit OPEN.`,
    },
  };

  return {
    ...prev,
    reqSeq: nextId,
    windowUsed: nextWindowUsed,
    circuit: nextCircuit,
    consecutiveFailures: nextFailures,
    counts: { ...prev.counts, dbError: prev.counts.dbError + 1 },
    lastOutcome: "db-error",
    lastCallout: trippedOpen
      ? {
          bn: prev.circuit === "half-open"
            ? "**Half-Open প্রোব ব্যর্থ!** DB এখনো ডাউন থাকায় Polly সাথে সাথেই Circuit Breaker-কে আবার **`OPEN`** করে দিয়েছে — পরের কলগুলো `1ms`-এ Fast-Fail হবে।"
            : `**Circuit Breaker ট্রিপ হয়ে \`OPEN\`!** পরপর \`${FAILURE_THRESHOLD}\` বার \`1200ms\` DB টাইমআউটের পর Polly সার্কিট খুলে দিয়েছে। এখন রিকোয়েস্ট পাঠালে ভাঙা DB-তে না গিয়েই **\`503 Circuit Open (Fast-Fail 1ms)\`** ফিরবে!`,
          en: prev.circuit === "half-open"
            ? "**Half-Open probe failed!** Downstream DB is still unhealthy, so Polly immediately snapped the circuit back to **`OPEN`** to fast-fail subsequent traffic in `1ms`."
            : `**Circuit Breaker tripped to \`OPEN\`!** After \`${FAILURE_THRESHOLD}\` consecutive \`1200ms\` DB timeouts, Polly opened the circuit. Next requests will return **\`503 Circuit Open (Fast-Fail 1ms)\`** without touching the DB!`,
        }
      : {
          bn: `**\`500 DB Timeout (1200ms)\`!** ক্যাশ খালি থাকায় রিকোয়েস্টটি ব্যর্থ DB-তে গেছে (ব্যর্থতা \`${nextFailures}/${FAILURE_THRESHOLD}\`)। আরেকটি ব্যর্থ রিকোয়েস্ট গেলেই Polly **Circuit Breaker \`OPEN\`** করে দেবে!`,
          en: `**\`500 DB Timeout (1200ms)\`!** Cache missed and hit the failing DB (failure \`${nextFailures}/${FAILURE_THRESHOLD}\`). One more failure will trip Polly's **Circuit Breaker to \`OPEN\`**!`,
        },
    events: [evt, ...prev.events].slice(0, 8),
  };
}

function stageTone(
  stage: "client" | "rate" | "cache" | "circuit" | "db",
  lastOutcome: OutcomeType | null
): "idle" | "pass" | "stop-good" | "stop-warn" | "stop-bad" | "bypass" {
  if (!lastOutcome) return "idle";
  if (stage === "client") return "pass";

  if (lastOutcome === "rate-limited") {
    return stage === "rate" ? "stop-warn" : "bypass";
  }
  if (lastOutcome === "cache-hit") {
    if (stage === "rate") return "pass";
    if (stage === "cache") return "stop-good";
    return "bypass";
  }
  if (lastOutcome === "circuit-open") {
    if (stage === "rate" || stage === "cache") return "pass";
    if (stage === "circuit") return "stop-bad";
    return "bypass";
  }
  if (lastOutcome === "db-miss-cached") {
    return stage === "db" ? "stop-good" : "pass";
  }
  // db-error
  return stage === "db" ? "stop-bad" : "pass";
}

function toneClasses(tone: ReturnType<typeof stageTone>): string {
  switch (tone) {
    case "pass":
      return "border-sky-500/70 bg-sky-500/10";
    case "stop-good":
      return "border-emerald-500 bg-emerald-500/15 shadow-sm";
    case "stop-warn":
      return "border-amber-500 bg-amber-500/15 shadow-sm";
    case "stop-bad":
      return "border-rose-500 bg-rose-500/15 shadow-sm";
    case "bypass":
      return "border-dashed border-[var(--border)] bg-[var(--surface)] opacity-50";
    default:
      return "border-[var(--border)] bg-[var(--surface)]";
  }
}

export function DotnetResilienceCacheViz() {
  const { lang } = useApp();
  const [sim, setSim] = useState<SimState>(createInitialState);

  const handleSendOne = () => {
    setSim((prev) => stepRequest(prev));
  };

  const handleSendBurst = () => {
    setSim((prev) => {
      let next = prev;
      for (let i = 0; i < 5; i += 1) {
        next = stepRequest(next);
      }
      return next;
    });
  };

  const handleToggleDb = () => {
    setSim((prev) => {
      const nextHealthy = !prev.dbHealthy;
      return {
        ...prev,
        dbHealthy: nextHealthy,
        lastCallout: nextHealthy
          ? {
              bn: "**Downstream DB এখন `Healthy`!** যদি Circuit Breaker এখনো `OPEN` থাকে, তবে **`Cooldown → Half-Open`** চেপে প্রোব করো অথবা **`Reset Window / Circuit`** দাও।",
              en: "**Downstream DB is now `Healthy`!** If the Circuit Breaker is still `OPEN`, click **`Cooldown → Half-Open`** to test a recovery probe or **`Reset Window / Circuit`**.",
            }
          : {
              bn: "**Downstream DB আউটেজ সিমুলেট করা হয়েছে (`Failing`)!** ক্যাশ খালি করে রিকোয়েস্ট পাঠালে ২টি ব্যর্থতার পরই Polly Circuit Breaker **`OPEN`** হয়ে API-কে সুরক্ষা দেবে।",
              en: "**Downstream DB Outage simulated (`Failing`)!** Clear the cache and send requests — after 2 failures Polly will trip **`OPEN`** to shield your API from cascading timeouts.",
            },
      };
    });
  };

  const handleClearCache = () => {
    setSim((prev) => ({
      ...prev,
      cacheWarm: false,
      lastCallout: {
        bn: "**Output/Redis Cache ক্লিয়ার করা হয়েছে!** পরের রিকোয়েস্টটি **Cache MISS** হয়ে Polly Circuit Breaker ও Downstream DB-এর মধ্য দিয়ে যাবে।",
        en: "**Output/Redis Cache cleared!** The next allowed request will **Cache MISS** and travel through Polly's Circuit Breaker toward Downstream DB.",
      },
    }));
  };

  const handleResetWindowAndCircuit = () => {
    setSim((prev) => ({
      ...prev,
      windowUsed: 0,
      circuit: "closed",
      consecutiveFailures: 0,
      lastOutcome: null,
      lastCallout: {
        bn: "**Rate Limit Window (`0/4`) ও Polly Circuit (`Closed`) রিসেট করা হয়েছে!** ক্যাশ ও DB স্টেট অপরিবর্তিত আছে — নতুন ট্রাফিক পরীক্ষা করতে পারো।",
        en: "**Rate Limit Window (`0/4`) and Polly Circuit (`Closed`) reset!** Cache and DB health remain as configured — ready for the next traffic test.",
      },
    }));
  };

  const handleCooldownHalfOpen = () => {
    setSim((prev) => ({
      ...prev,
      circuit: "half-open",
      lastCallout: {
        bn: "**Break Duration শেষ → Circuit এখন `HALF-OPEN`!** পরের ১টি Cache MISS রিকোয়েস্ট প্রোব হিসেবে DB-তে যাবে: সফল হলে **`CLOSED`**, ব্যর্থ হলে আবার **`OPEN`**!",
        en: "**Break duration elapsed → Circuit is now `HALF-OPEN`!** The next Cache MISS request will act as a canary probe to the DB: success transitions to **`CLOSED`**, failure snaps right back to **`OPEN`**!",
      },
    }));
  };

  const handleFullReset = () => {
    setSim(createInitialState());
  };

  const totalSavedDbCalls =
    sim.counts.cacheHit + sim.counts.rateLimited + sim.counts.circuitOpen;

  const circuitBadgeClass =
    sim.circuit === "open"
      ? "bg-rose-600 text-white"
      : sim.circuit === "half-open"
      ? "bg-amber-500 text-white"
      : "bg-emerald-600 text-white";

  return (
    <div className="space-y-4">
      {/* Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSendOne}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700 transition-colors cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "Send Request" : "Send Request"}</span>
          </button>

          <button
            type="button"
            onClick={handleSendBurst}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-700 transition-colors cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "Send 5x Burst" : "Send 5x Burst"}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleDb}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              sim.dbHealthy
                ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/20"
                : "border-rose-500 bg-rose-600 text-white hover:bg-rose-700"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? `DB Outage: ${sim.dbHealthy ? "Healthy" : "Failing"}`
                : `Toggle DB Outage (${sim.dbHealthy ? "Healthy" : "Failing"})`}
            </span>
          </button>

          <button
            type="button"
            onClick={handleClearCache}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-amber-500/60 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span>{lang === "bn" ? "Clear Cache" : "Clear Cache"}</span>
          </button>

          <button
            type="button"
            onClick={handleResetWindowAndCircuit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-sky-500/60 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>{lang === "bn" ? "Reset Window / Circuit" : "Reset Window / Circuit"}</span>
          </button>

          {sim.circuit === "open" && (
            <button
              type="button"
              onClick={handleCooldownHalfOpen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500 bg-amber-500/15 px-2.5 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 transition-colors cursor-pointer"
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "Cooldown → Half-Open" : "Cooldown → Half-Open"}</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleFullReset}
          aria-label={lang === "bn" ? "সম্পূর্ণ সিমুলেটর রিসেট" : "Reset all counters and log"}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
        >
          {lang === "bn" ? "সব রিসেট" : "Clear Log"}
        </button>
      </div>

      {/* Pipeline Visualization */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <Activity className="h-4 w-4 text-violet-500" />
            <span>
              {lang === "bn"
                ? "ASP.NET Core ট্রাফিক প্রটেকশন পাইপলাইন"
                : "ASP.NET Core Traffic Protection Pipeline"}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            <Sparkles className="h-3 w-3" />
            {lang === "bn"
              ? `DB কল বাঁচানো হয়েছে: ${totalSavedDbCalls}`
              : `DB Calls Shielded: ${totalSavedDbCalls}`}
          </span>
        </div>

        {/* 5-Stage Pipeline Track */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {/* 1. Client Request */}
          <motion.div
            layout
            className={`rounded-xl border-2 p-3 space-y-1.5 transition-colors ${toneClasses(
              stageTone("client", sim.lastOutcome)
            )}`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)]">
              <span>#1 CLIENT</span>
              <ArrowRight className="h-3 w-3" />
            </div>
            <div className="text-xs font-extrabold text-[var(--text)]">
              {lang === "bn" ? "Client Request" : "Client Request"}
            </div>
            <div className="font-mono-code text-[10px] text-[var(--text-muted)]">
              GET /api/products/42
            </div>
            <div className="pt-1 font-mono-code text-[11px] font-bold text-sky-700 dark:text-sky-300">
              {lang === "bn" ? `মোট রিকোয়েস্ট: #${sim.reqSeq}` : `Total Sent: #${sim.reqSeq}`}
            </div>
          </motion.div>

          {/* 2. Rate Limiter */}
          <motion.div
            layout
            className={`rounded-xl border-2 p-3 space-y-1.5 transition-colors ${toneClasses(
              stageTone("rate", sim.lastOutcome)
            )}`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <Gauge className="h-3 w-3 text-amber-500" />
                #2 RATE LIMITER
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                  sim.windowUsed >= RATE_QUOTA
                    ? "bg-amber-600 text-white"
                    : "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                }`}
              >
                {sim.windowUsed}/{RATE_QUOTA}
              </span>
            </div>
            <div className="text-xs font-extrabold text-[var(--text)]">
              {lang === "bn" ? "Rate Limiter (4/window)" : "Rate Limiter (4/window)"}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)] border border-[var(--border)]">
              <motion.div
                className={`h-full rounded-full ${
                  sim.windowUsed >= RATE_QUOTA ? "bg-amber-500" : "bg-sky-500"
                }`}
                initial={false}
                animate={{ width: `${(sim.windowUsed / RATE_QUOTA) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">
              {sim.windowUsed >= RATE_QUOTA
                ? lang === "bn"
                  ? "কোটা পূর্ণ → 429"
                  : "Quota full → 429"
                : lang === "bn"
                ? `বাকি ${RATE_QUOTA - sim.windowUsed}টি স্লট`
                : `${RATE_QUOTA - sim.windowUsed} slots left`}
            </div>
          </motion.div>

          {/* 3. Output / Redis Cache */}
          <motion.div
            layout
            className={`rounded-xl border-2 p-3 space-y-1.5 transition-colors ${toneClasses(
              stageTone("cache", sim.lastOutcome)
            )}`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <Layers className="h-3 w-3 text-emerald-500" />
                #3 CACHE
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                  sim.cacheWarm
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-500/20 text-[var(--text-muted)]"
                }`}
              >
                {sim.cacheWarm ? "WARM" : "EMPTY"}
              </span>
            </div>
            <div className="text-xs font-extrabold text-[var(--text)]">
              {lang === "bn" ? "Output / Redis Cache" : "Output / Redis Cache"}
            </div>
            <div className="font-mono-code text-[10px] text-[var(--text-muted)]">
              {sim.cacheWarm ? "HIT → 200 (3ms)" : "MISS → pass-through"}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">
              {sim.cacheWarm
                ? lang === "bn"
                  ? "পেলোড ক্যাশড আছে"
                  : "Entry hot in memory/Redis"
                : lang === "bn"
                ? "ক্যাশ খালি (TTL/Evicted)"
                : "No cached entry yet"}
            </div>
          </motion.div>

          {/* 4. Polly Circuit Breaker */}
          <motion.div
            layout
            className={`rounded-xl border-2 p-3 space-y-1.5 transition-colors ${toneClasses(
              stageTone("circuit", sim.lastOutcome)
            )}`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                {sim.circuit === "open" ? (
                  <ShieldOff className="h-3 w-3 text-rose-500" />
                ) : sim.circuit === "half-open" ? (
                  <ShieldAlert className="h-3 w-3 text-amber-500" />
                ) : (
                  <ShieldCheck className="h-3 w-3 text-emerald-500" />
                )}
                #4 POLLY
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold uppercase ${circuitBadgeClass}`}
              >
                {sim.circuit}
              </span>
            </div>
            <div className="text-xs font-extrabold text-[var(--text)]">
              {lang === "bn" ? "Polly Circuit Breaker" : "Polly Circuit Breaker"}
            </div>
            <div className="font-mono-code text-[10px] text-[var(--text-muted)]">
              {lang === "bn"
                ? `ব্যর্থতা: ${sim.consecutiveFailures}/${FAILURE_THRESHOLD}`
                : `Failures: ${sim.consecutiveFailures}/${FAILURE_THRESHOLD}`}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">
              {sim.circuit === "open"
                ? lang === "bn"
                  ? "Fast-Fail 503 (1ms)"
                  : "Fast-Fail 503 (1ms)"
                : sim.circuit === "half-open"
                ? lang === "bn"
                  ? "১টি প্রোব অনুমোদিত"
                  : "1 canary probe allowed"
                : lang === "bn"
                ? "স্বাভাবিক প্রবাহ চালু"
                : "Normal traffic flow"}
            </div>
          </motion.div>

          {/* 5. Downstream DB */}
          <motion.div
            layout
            className={`rounded-xl border-2 p-3 space-y-1.5 transition-colors ${toneClasses(
              stageTone("db", sim.lastOutcome)
            )}`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <Database className="h-3 w-3 text-indigo-500" />
                #5 DB
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                  sim.dbHealthy ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                }`}
              >
                {sim.dbHealthy ? "HEALTHY" : "FAILING"}
              </span>
            </div>
            <div className="text-xs font-extrabold text-[var(--text)]">
              {lang === "bn" ? "Downstream DB" : "Downstream DB"}
            </div>
            <div className="font-mono-code text-[10px] text-[var(--text-muted)]">
              {sim.dbHealthy ? "SQL Query ~140ms" : "Timeout 500 (1200ms)"}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">
              {lang === "bn"
                ? `মোট DB হিট: ${sim.counts.dbMissCached + sim.counts.dbError}`
                : `Total DB Hits: ${sim.counts.dbMissCached + sim.counts.dbError}`}
            </div>
          </motion.div>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          <div className="rounded-xl border border-emerald-500/30 bg-[var(--surface)] p-3 text-center">
            <div className="font-mono-code text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
              200 Cache HIT (3ms)
            </div>
            <div className="mt-1 font-mono-code text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {sim.counts.cacheHit}
            </div>
          </div>

          <div className="rounded-xl border border-sky-500/30 bg-[var(--surface)] p-3 text-center">
            <div className="font-mono-code text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">
              200 DB MISS → Cached (140ms)
            </div>
            <div className="mt-1 font-mono-code text-xl font-extrabold text-sky-600 dark:text-sky-400">
              {sim.counts.dbMissCached}
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-[var(--surface)] p-3 text-center">
            <div className="font-mono-code text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
              429 Rate Limited
            </div>
            <div className="mt-1 font-mono-code text-xl font-extrabold text-amber-600 dark:text-amber-400">
              {sim.counts.rateLimited}
            </div>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-[var(--surface)] p-3 text-center">
            <div className="font-mono-code text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
              503 Circuit Open (Fast-Fail 1ms)
            </div>
            <div className="mt-1 font-mono-code text-xl font-extrabold text-rose-600 dark:text-rose-400">
              {sim.counts.circuitOpen}
              {sim.counts.dbError > 0 && (
                <span className="ml-1.5 text-xs font-bold text-[var(--text-muted)]">
                  (+{sim.counts.dbError} DB 500)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Explanatory Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${sim.reqSeq}-${sim.cacheWarm}-${sim.dbHealthy}-${sim.circuit}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            sim.lastOutcome === "db-error" || sim.lastOutcome === "circuit-open"
              ? "border-rose-500/60 bg-rose-500/10 text-rose-950 dark:text-rose-100"
              : sim.lastOutcome === "rate-limited"
              ? "border-amber-500/60 bg-amber-500/10 text-amber-950 dark:text-amber-100"
              : sim.lastOutcome === "cache-hit" || sim.lastOutcome === "db-miss-cached"
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
          }`}
        >
          {sim.lastOutcome === "db-error" ||
          sim.lastOutcome === "circuit-open" ||
          sim.lastOutcome === "rate-limited" ? (
            <AlertTriangle
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                sim.lastOutcome === "rate-limited"
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          <p>
            <RichText text={lang === "bn" ? sim.lastCallout.bn : sim.lastCallout.en} />
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Live Event Log */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          <span>{lang === "bn" ? "লাইভ রিকোয়েস্ট ইভেন্ট লগ (সর্বশেষ ৮টি)" : "Live Request Event Log (Latest 8)"}</span>
          <span className="font-mono-code font-semibold">
            {lang === "bn" ? `মোট: ${sim.reqSeq}` : `Total: ${sim.reqSeq}`}
          </span>
        </div>

        {sim.events.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)] px-3 py-4 text-center text-xs text-[var(--text-muted)]">
            <RichText
              text={
                lang === "bn"
                  ? "এখনো কোনো রিকোয়েস্ট পাঠানো হয়নি — **`Send 5x Burst`** ক্লিক করে শুরু করো!"
                  : "No requests sent yet — click **`Send 5x Burst`** to see the pipeline in action!"
              }
            />
          </div>
        ) : (
          <div className="space-y-1.5">
            <AnimatePresence initial={false}>
              {sim.events.map((evt) => {
                const badgeTone =
                  evt.outcome === "cache-hit"
                    ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/40"
                    : evt.outcome === "db-miss-cached"
                    ? "bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/40"
                    : evt.outcome === "rate-limited"
                    ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40"
                    : "bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/40";

                return (
                  <motion.div
                    key={evt.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
                        #{evt.id}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono-code text-[11px] font-bold ${badgeTone}`}
                      >
                        {lang === "bn" ? evt.label.bn : evt.label.en}
                      </span>
                      <span className="text-[var(--text)]">
                        <RichText text={lang === "bn" ? evt.detail.bn : evt.detail.en} />
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-code text-[10px] text-[var(--text-muted)]">
                      <span>Win {evt.windowSnapshot}</span>
                      <span>·</span>
                      <span className="uppercase">{evt.circuitAfter}</span>
                      <span>·</span>
                      <span className="font-bold text-[var(--text)]">{evt.latencyMs}ms</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
