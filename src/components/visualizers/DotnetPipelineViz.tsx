"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  ShieldAlert,
  StepForward,
  AlertTriangle,
  RefreshCw,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

type DiLifetime = "transient" | "scoped" | "singleton";

interface MiddlewareNode {
  id: string;
  name: string;
  shortName: string;
  inCode: string;
  outCode: string;
  inDesc: { bn: string; en: string };
  outDesc: { bn: string; en: string };
  shortCircuitDesc?: { bn: string; en: string };
}

const MIDDLEWARES: MiddlewareNode[] = [
  {
    id: "exception",
    name: "ExceptionHandler",
    shortName: "Exceptions",
    inCode: "try { await next(ctx); }",
    outCode: "catch (ex) => 500 JSON",
    inDesc: {
      bn: "পুরো পাইপলাইনকে try-catch দিয়ে ঘিরে রাখে যাতে কোনো আনহ্যান্ডেলড এরর ফাঁস না হয়।",
      en: "Wraps the rest of the pipeline in try/catch so unhandled errors never leak stack traces.",
    },
    outDesc: {
      bn: "নিচ থেকে কোনো এরর এলে ক্লিন 500 ProblemDetails রেসপন্স পাঠায়।",
      en: "If an exception bubbled up, converts it into a clean 500 ProblemDetails response.",
    },
  },
  {
    id: "https",
    name: "HTTPS & HSTS",
    shortName: "HTTPS",
    inCode: "if (!ctx.Request.IsHttps) redirect();",
    outCode: "headers[\"Strict-Transport-Security\"] = ...;",
    inDesc: {
      bn: "অনিরাপদ HTTP রিকোয়েস্টকে এনক্রিপ্টেড HTTPS-এ রিডাইরেক্ট করে।",
      en: "Redirects insecure HTTP traffic to encrypted HTTPS connections.",
    },
    outDesc: {
      bn: "রেসপন্স হেডারে HSTS যোগ করে যাতে ব্রাউজার ভবিষ্যতেও HTTPS ব্যবহার করে।",
      en: "Adds HSTS security header on the response so browsers always enforce HTTPS.",
    },
  },
  {
    id: "routing",
    name: "Routing",
    shortName: "Routing",
    inCode: "var endpoint = MatchRoute(\"/api/orders\");",
    outCode: "await next(ctx); // route already matched",
    inDesc: {
      bn: "URL ও HTTP Method দেখে ঠিক করে কোন Endpoint-এ রিকোয়েস্ট যাবে।",
      en: "Matches URL path and HTTP method to select the target endpoint metadata.",
    },
    outDesc: {
      bn: "রাউটিং স্টেপ রেসপন্স রিটার্নের সময় অপরিবর্তিত থাকে (pass-through)।",
      en: "Passes the finished response back up the pipeline unchanged.",
    },
  },
  {
    id: "auth",
    name: "Auth / AuthZ",
    shortName: "Auth/AuthZ",
    inCode: "if (!user.IsAuthorized) return 401;",
    outCode: "log(\"Audit: allowed for \" + user.Id);",
    inDesc: {
      bn: "JWT/Cookie যাচাই করে দেখে ব্যবহারকারীর অনুমতি (role/policy) আছে কি না।",
      en: "Validates JWT/cookie identity and enforces authorization policies.",
    },
    outDesc: {
      bn: "অনুমোদিত রিকোয়েস্টের অডিট লগ সম্পূর্ণ করে উপরের মিডলওয়্যারে পাঠায়।",
      en: "Finalizes auth audit logging as the response unwinds upward.",
    },
    shortCircuitDesc: {
      bn: "শর্ট-সার্কিট! অনুমতি না থাকায় Endpoint-এ না গিয়েই এখান থেকে সরাসরি 401 Unauthorized ফিরে যাচ্ছে।",
      en: "Short-circuited! Without valid auth, the pipeline returns 401 immediately without invoking the Endpoint.",
    },
  },
  {
    id: "endpoint",
    name: "Endpoint",
    shortName: "Controller",
    inCode: "var order = await _service.GetAsync(id);",
    outCode: "return Results.Ok(order); // 200 OK",
    inDesc: {
      bn: "Controller বা Minimal API হ্যান্ডলার মূল বিজনেস লজিক চালায়।",
      en: "Controller or Minimal API executes business logic using injected DI services.",
    },
    outDesc: {
      bn: "JSON রেসপন্স তৈরি করে পাইপলাইনের উল্টো পথে ফেরত পাঠায়।",
      en: "Serializes the 200 OK JSON payload and starts unwinding the response.",
    },
  },
];

interface PipelineFrame {
  activeIdx: number;
  phase: "in" | "out" | "short";
  statusCode: number | null;
}

function buildFrames(shortCircuit: boolean): PipelineFrame[] {
  if (shortCircuit) {
    return [
      { activeIdx: 0, phase: "in", statusCode: null },
      { activeIdx: 1, phase: "in", statusCode: null },
      { activeIdx: 2, phase: "in", statusCode: null },
      { activeIdx: 3, phase: "short", statusCode: 401 },
      { activeIdx: 2, phase: "out", statusCode: 401 },
      { activeIdx: 1, phase: "out", statusCode: 401 },
      { activeIdx: 0, phase: "out", statusCode: 401 },
    ];
  }
  return [
    { activeIdx: 0, phase: "in", statusCode: null },
    { activeIdx: 1, phase: "in", statusCode: null },
    { activeIdx: 2, phase: "in", statusCode: null },
    { activeIdx: 3, phase: "in", statusCode: null },
    { activeIdx: 4, phase: "in", statusCode: 200 },
    { activeIdx: 3, phase: "out", statusCode: 200 },
    { activeIdx: 2, phase: "out", statusCode: 200 },
    { activeIdx: 1, phase: "out", statusCode: 200 },
    { activeIdx: 0, phase: "out", statusCode: 200 },
  ];
}

function makeIds(lifetime: DiLifetime, seed: number) {
  const base = 100 + seed * 10;
  if (lifetime === "transient") {
    return {
      r1Ctrl: `#T-${base + 1}`,
      r1Svc: `#T-${base + 2}`,
      r2Ctrl: `#T-${base + 3}`,
      r2Svc: `#T-${base + 4}`,
    };
  }
  if (lifetime === "scoped") {
    return {
      r1Ctrl: `#SC-${base + 1}`,
      r1Svc: `#SC-${base + 1}`,
      r2Ctrl: `#SC-${base + 2}`,
      r2Svc: `#SC-${base + 2}`,
    };
  }
  return {
    r1Ctrl: `#SG-${900 + seed}`,
    r1Svc: `#SG-${900 + seed}`,
    r2Ctrl: `#SG-${900 + seed}`,
    r2Svc: `#SG-${900 + seed}`,
  };
}

export function DotnetPipelineViz() {
  const { lang } = useApp();
  const [shortCircuit, setShortCircuit] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [lifetime, setLifetime] = useState<DiLifetime>("scoped");
  const [captiveBug, setCaptiveBug] = useState(false);
  const [seed, setSeed] = useState(0);

  const frames = buildFrames(shortCircuit);
  const safeStep = Math.min(stepIdx, frames.length - 1);
  const frame = frames[safeStep];
  const activeNode = MIDDLEWARES[frame.activeIdx];

  const handleToggleShortCircuit = (next: boolean) => {
    setShortCircuit(next);
    setStepIdx(0);
  };

  const handleStep = () => {
    setStepIdx((prev) => (prev + 1 < frames.length ? prev + 1 : 0));
  };

  const handleReset = () => setStepIdx(0);

  const ids = makeIds(lifetime, seed);
  const captiveDbId = `#DB-TRAPPED-${seed + 1}`;

  const lifetimeBadgeClass: Record<DiLifetime, string> = {
    transient: "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300",
    scoped: "border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-300",
    singleton: "border-violet-500/50 bg-violet-500/15 text-violet-700 dark:text-violet-300",
  };

  return (
    <div className="space-y-6">
      {/* PART 1: Middleware Request/Response Pipeline */}
      <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <Layers className="h-4 w-4 text-sky-500" />
            <span>
              {lang === "bn"
                ? "১. ASP.NET Core Middleware পাইপলাইন"
                : "1. ASP.NET Core Middleware Pipeline"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleToggleShortCircuit(!shortCircuit)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                shortCircuit
                  ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              {lang === "bn" ? "401 শর্ট-সার্কিট" : "401 Short-Circuit"}
            </button>

            <button
              type="button"
              onClick={handleStep}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer hover:bg-sky-700 transition-colors"
            >
              <StepForward className="h-3.5 w-3.5" />
              {lang === "bn"
                ? `ধাপ ${safeStep + 1}/${frames.length}`
                : `Step ${safeStep + 1}/${frames.length}`}
            </button>

            <button
              type="button"
              aria-label={lang === "bn" ? "পাইপলাইন রিসেট" : "Reset pipeline"}
              onClick={handleReset}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Visual Pipeline Track */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {MIDDLEWARES.map((mw, idx) => {
            const isActive = idx === frame.activeIdx;
            const isSkipped = shortCircuit && idx === 4;
            const isShortHit = isActive && frame.phase === "short";
            const isOut = isActive && frame.phase === "out";

            return (
              <motion.button
                type="button"
                key={mw.id}
                layout
                onClick={() => {
                  const found = frames.findIndex((f) => f.activeIdx === idx);
                  if (found !== -1) setStepIdx(found);
                }}
                className={`relative rounded-xl border-2 p-2.5 text-left transition-all cursor-pointer ${
                  isShortHit
                    ? "border-rose-500 bg-rose-500/15 shadow-sm"
                    : isOut
                    ? "border-emerald-500 bg-emerald-500/15 shadow-sm"
                    : isActive
                    ? "border-sky-500 bg-sky-500/15 shadow-sm"
                    : isSkipped
                    ? "border-dashed border-[var(--border)] bg-[var(--surface)] opacity-45"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-sky-500/40"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)]">
                  <span>#{idx + 1}</span>
                  {isActive && (
                    <span
                      className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        isShortHit
                          ? "bg-rose-600 text-white"
                          : isOut
                          ? "bg-emerald-600 text-white"
                          : "bg-sky-600 text-white"
                      }`}
                    >
                      {isOut || isShortHit ? (
                        <>
                          <ArrowLeft className="h-2.5 w-2.5" />
                          {isShortHit ? "401" : "RES"}
                        </>
                      ) : (
                        <>
                          REQ <ArrowRight className="h-2.5 w-2.5" />
                        </>
                      )}
                    </span>
                  )}
                  {isSkipped && <span className="text-rose-500">SKIP</span>}
                </div>
                <div className="mt-1 text-xs font-bold text-[var(--text)] truncate">
                  {mw.shortName}
                </div>
                <div className="mt-0.5 text-[10px] text-[var(--text-muted)] truncate">
                  {mw.name}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Step Inspector */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${safeStep}-${shortCircuit}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-xs space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-[var(--text)]">
                <span>{activeNode.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    frame.phase === "short"
                      ? "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                      : frame.phase === "out"
                      ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                      : "bg-sky-500/20 text-sky-700 dark:text-sky-300"
                  }`}
                >
                  {frame.phase === "short"
                    ? lang === "bn"
                      ? "শর্ট-সার্কিট (401)"
                      : "Short-Circuit (401)"
                    : frame.phase === "out"
                    ? lang === "bn"
                      ? `রেসপন্স ফেরা (${frame.statusCode})`
                      : `Response Unwinding (${frame.statusCode})`
                    : lang === "bn"
                    ? "রিকোয়েস্ট প্রবেশ"
                    : "Request Entering"}
                </span>
              </div>
              <code className="rounded bg-[var(--surface-alt)] px-2 py-1 font-mono-code text-[11px] text-[var(--text)]">
                {frame.phase === "out" ? activeNode.outCode : activeNode.inCode}
              </code>
            </div>
            <p className="text-[var(--text-muted)] leading-relaxed">
              {frame.phase === "short" && activeNode.shortCircuitDesc
                ? activeNode.shortCircuitDesc[lang]
                : frame.phase === "out"
                ? activeNode.outDesc[lang]
                : activeNode.inDesc[lang]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* PART 2: DI Lifetime & Captive Dependency Simulator */}
      <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn"
              ? "২. Dependency Injection Lifetime (Request 1 বনাম Request 2)"
              : "2. Dependency Injection Lifetime (Request 1 vs Request 2)"}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
              {(["transient", "scoped", "singleton"] as DiLifetime[]).map((lt) => (
                <button
                  type="button"
                  key={lt}
                  onClick={() => {
                    setLifetime(lt);
                    if (lt !== "singleton") setCaptiveBug(false);
                  }}
                  className={`rounded-md px-2.5 py-1 capitalize cursor-pointer transition-colors ${
                    lifetime === lt
                      ? lt === "transient"
                        ? "bg-amber-600 text-white"
                        : lt === "scoped"
                        ? "bg-sky-600 text-white"
                        : "bg-violet-600 text-white"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {lt}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label={lang === "bn" ? "নতুন ইনস্ট্যান্স আইডি" : "Regenerate instance IDs"}
              onClick={() => setSeed((s) => s + 1)}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Request 1 & Request 2 Cards */}
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              req: lang === "bn" ? "HTTP Request #1" : "HTTP Request #1",
              ctrlId: ids.r1Ctrl,
              svcId: ids.r1Svc,
              user: "User A",
            },
            {
              req: lang === "bn" ? "HTTP Request #2" : "HTTP Request #2",
              ctrlId: ids.r2Ctrl,
              svcId: ids.r2Svc,
              user: "User B",
            },
          ].map((r, i) => (
            <div
              key={i}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{r.req}</span>
                <span className="text-[11px] font-normal text-[var(--text-muted)]">{r.user}</span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5">
                  <span className="text-[var(--text-muted)]">OrderController</span>
                  <motion.span
                    key={r.ctrlId}
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`rounded border px-2 py-0.5 font-mono-code font-bold ${lifetimeBadgeClass[lifetime]}`}
                  >
                    {r.ctrlId}
                  </motion.span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5">
                  <span className="text-[var(--text-muted)]">OrderService</span>
                  <motion.span
                    key={r.svcId}
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`rounded border px-2 py-0.5 font-mono-code font-bold ${lifetimeBadgeClass[lifetime]}`}
                  >
                    {r.svcId}
                  </motion.span>
                </div>

                {captiveBug && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between rounded-lg border border-rose-500/60 bg-rose-500/10 px-2.5 py-1.5"
                  >
                    <span className="font-semibold text-rose-700 dark:text-rose-300">
                      Scoped AppDbContext
                    </span>
                    <span className="rounded bg-rose-600 px-2 py-0.5 font-mono-code text-[10px] font-bold text-white">
                      {captiveDbId}
                    </span>
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Captive Dependency Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
          <button
            type="button"
            onClick={() => {
              const next = !captiveBug;
              setCaptiveBug(next);
              if (next) setLifetime("singleton");
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
              captiveBug
                ? "border-rose-500 bg-rose-600 text-white"
                : "border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20"
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            {lang === "bn"
              ? captiveBug
                ? "Captive Dependency চালু আছে (বন্ধ করো)"
                : "Singleton-এ Scoped DbContext ঢুকিয়ে দেখো!"
              : captiveBug
              ? "Captive Dependency Active (Turn Off)"
              : "Simulate Captive Dependency (Scoped in Singleton)"}
          </button>

          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            {lifetime === "transient"
              ? lang === "bn"
                ? "প্রতিবার ইনজেক্টে নতুন অবজেক্ট।"
                : "Fresh instance on every injection."
              : lifetime === "scoped"
              ? lang === "bn"
                ? "একটি HTTP রিকোয়েস্টে ১টি শেয়ার্ড অবজেক্ট।"
                : "One shared instance per HTTP request."
              : lang === "bn"
              ? "পুরো অ্যাপের লাইফটাইমে মাত্র ১টি অবজেক্ট।"
              : "Single shared instance for the entire app lifetime."}
          </span>
        </div>

        {/* Warning or Safe Callout */}
        {captiveBug ? (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2.5 rounded-xl border-2 border-rose-500/60 bg-rose-500/10 p-3 text-xs text-rose-800 dark:text-rose-200"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
            <div className="space-y-1">
              <div className="font-bold">
                {lang === "bn"
                  ? "সতর্কতা: Captive Dependency Trap!"
                  : "Warning: Captive Dependency Trap!"}
              </div>
              <p className="leading-relaxed">
                {lang === "bn"
                  ? `Singleton সার্ভিসের ভেতর Scoped AppDbContext ইনজেক্ট করলে একই ${captiveDbId} ইনস্ট্যান্স Request #1 ও Request #2 উভয় জায়গায় আটকে থাকে! ASP.NET Core ডেভেলপমেন্টে InvalidOperationException ছুড়বে, আর প্রোডাকশনে থ্রেড-সেফটি ও মেমোরি লিক ঘটবে। সমাধান: IServiceScopeFactory ব্যবহার করো।`
                  : `Injecting a Scoped AppDbContext into a Singleton traps ${captiveDbId} across Request #1 and #2 forever! ASP.NET Core throws InvalidOperationException in Development, and causes race conditions / stale state in Production. Fix: inject IServiceScopeFactory and create a scope per unit of work.`}
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>
              {lang === "bn"
                ? "নিরাপদ নিয়ম: কখনোই দীর্ঘ লাইফটাইম (Singleton)-এর ভেতর স্বল্প লাইফটাইম (Scoped) সার্ভিস সরাসরি ইনজেক্ট করবে না।"
                : "Golden Rule: never inject a shorter-lived service (Scoped) directly into a longer-lived service (Singleton)."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
