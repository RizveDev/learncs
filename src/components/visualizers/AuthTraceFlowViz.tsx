"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  ChevronRight,
  GitCommitHorizontal,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

interface FlowStep {
  titleBn: string;
  titleEn: string;
  actor: string;
  detailBn: string;
  detailEn: string;
  wire: string;
}

const OAUTH_STEPS: FlowStep[] = [
  {
    titleBn: "১. Browser → BFF → PAR Request",
    titleEn: "1. Browser → BFF → PAR Request",
    actor: "Client / BFF",
    detailBn: "BFF সার্ভার `code_verifier` (গোপন র‍্যান্ডম) ও তার SHA-256 হ্যাশ `code_challenge` তৈরি করে ব্যাক-চ্যানেলে পাঠায় (RFC 9126 PAR)।",
    detailEn: "The BFF creates a secret `code_verifier`, hashes it with SHA-256 (`code_challenge`), and pushes parameters via back-channel PAR (RFC 9126).",
    wire: `POST /par -> { request_uri: "urn:ietf:params:oauth:request_uri:6esc..." }`,
  },
  {
    titleBn: "২. Auth Server Login + `iss` রিটার্ন",
    titleEn: "2. Auth Server Login + `iss` Return",
    actor: "Auth Server",
    detailBn: "ইউজার লগইন ও অনুমতি দিলে সার্ভার স্বল্পমেয়াদি `code`, `state` ও `iss` (Mix-Up attack ঠেকাতে RFC 9207) ফেরত দেয়।",
    detailEn: "After consent, the AS returns a short-lived `code`, `state`, and `iss` (RFC 9207 mix-up defense) to the exact registered `redirect_uri`.",
    wire: `302 /cb?code=ac_9f2&state=st_71&iss=https://auth.food.test`,
  },
  {
    titleBn: "৩. Back-Channel Token Exchange + DPoP",
    titleEn: "3. Back-Channel Token Exchange + DPoP",
    actor: "BFF ↔ AS",
    detailBn: "BFF আসল `code_verifier` ও প্রাইভেট কি দিয়ে স্বাক্ষরিত `DPoP` প্রুফ পাঠিয়ে `at+jwt` নেয়; টোকেন কখনো ব্রাউজার JS-এ যায় না।",
    detailEn: "BFF exchanges `code` + `code_verifier` + signed `DPoP` proof for an `at+jwt` bound via `cnf.jkt` and stores it behind an HttpOnly cookie.",
    wire: `typ: "at+jwt" | cnf: { jkt: "0ZcOCORZNYy..." } | Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Strict`,
  },
  {
    titleBn: "৪. Resource Server Verification",
    titleEn: "4. Resource Server Verification",
    actor: "API Gateway",
    detailBn: "API সার্ভার allowlist অ্যালগরিদম (`ES256`), `iss`, `aud`, `exp`, `typ=at+jwt`, এবং DPoP কি-বাউন্ডিং যাচাই করে ডেটা দেয়।",
    detailEn: "The API checks pinned algorithm (`ES256`), `iss`, `aud`, `exp`, `typ=at+jwt`, JWKS key, and matching DPoP proof before executing.",
    wire: `Authorization: DPoP eyJ...  |  DPoP: eyJ...(htm=GET, ath=sha256(at))`,
  },
];

interface TraceSpan {
  service: string;
  op: string;
  startMs: number;
  durMs: number;
  color: string;
  spanId: string;
  parentId: string;
  noteBn: string;
  noteEn: string;
}

const TRACE_SPANS: TraceSpan[] = [
  {
    service: "api-gateway",
    op: "POST /orders",
    startMs: 0,
    durMs: 420,
    color: "bg-sky-500",
    spanId: "a1b2c3d400000001",
    parentId: "0000000000000000",
    noteBn: "প্রবেশদ্বার: নতুন `trace_id` তৈরি করে `traceparent` হেডার সব নিচের সার্ভিসে পাঠাল।",
    noteEn: "Edge entry: mints `trace_id` and injects W3C `traceparent` header downstream.",
  },
  {
    service: "order-service",
    op: "createOrder()",
    startMs: 18,
    durMs: 382,
    color: "bg-emerald-500",
    spanId: "a1b2c3d400000002",
    parentId: "a1b2c3d400000001",
    noteBn: "অর্ডার যাচাই করে Redis ক্যাশ ও Payment সার্ভিসকে ডাকল।",
    noteEn: "Validates cart, checks Redis price cache, and calls Payment over gRPC.",
  },
  {
    service: "redis-cache",
    op: "GET menu:kacchi",
    startMs: 28,
    durMs: 3,
    color: "bg-amber-400",
    spanId: "a1b2c3d400000003",
    parentId: "a1b2c3d400000002",
    noteBn: "মাত্র ৩ms — ক্যাশ হিট! সমস্যা এখানে নয়।",
    noteEn: "Only 3ms cache hit — definitely not the bottleneck.",
  },
  {
    service: "payment-service",
    op: "grpc ChargeCard",
    startMs: 42,
    durMs: 342,
    color: "bg-rose-500",
    spanId: "a1b2c3d400000004",
    parentId: "a1b2c3d400000002",
    noteBn: "এটাই দোষী স্প্যান (৩৪২ms)! P99 মেট্রিক হিস্টোগ্রামের Exemplar-এ ক্লিক করেই এখানে পৌঁছানো গেছে।",
    noteEn: "Root culprit (342ms)! Linked directly from the P99 metric histogram Exemplar.",
  },
  {
    service: "ebpf-profile",
    op: "On-CPU / Lock wait",
    startMs: 110,
    durMs: 255,
    color: "bg-violet-500",
    spanId: "a1b2c3d400000005",
    parentId: "a1b2c3d400000004",
    noteBn: "OTel Profiles (4th signal): ২৫৫ms সময় কেটেছে `tlsHandshake` + mutex wait-এ (Off-CPU)! ",
    noteEn: "OTel Profiles (4th signal): 255ms spent inside TLS connection pool mutex wait (Off-CPU).",
  },
];

export function AuthTraceFlowViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<"oauth" | "trace">("oauth");
  const [step, setStep] = useState(0);
  const [attackMode, setAttackMode] = useState<"none" | "nopkce" | "algconf" | "dpop">("none");
  const [selectedSpan, setSelectedSpan] = useState(3);
  const [safeBaggage, setSafeBaggage] = useState(true);

  const curStep = OAUTH_STEPS[step];
  const curSpan = TRACE_SPANS[selectedSpan];

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1">
          <button
            type="button"
            onClick={() => setMode("oauth")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === "oauth"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            {lang === "bn" ? "OAuth 2.1 + PKCE + DPoP" : "OAuth 2.1 + PKCE + DPoP"}
          </button>
          <button
            type="button"
            onClick={() => setMode("trace")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === "trace"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <GitCommitHorizontal className="h-3.5 w-3.5" />
            {lang === "bn" ? "OTel Trace + Profiles + Baggage" : "OTel Trace + Profiles + Baggage"}
          </button>
        </div>
      </div>

      {mode === "oauth" ? (
        <div className="space-y-3.5">
          {/* Step buttons */}
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {OAUTH_STEPS.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStep(idx)}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-[11px] font-bold transition cursor-pointer ${
                  step === idx
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <span className="truncate">{s.actor}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3.5 space-y-2 text-slate-200">
            <div className="text-xs font-bold text-emerald-400">
              {lang === "bn" ? curStep.titleBn : curStep.titleEn}
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              {lang === "bn" ? curStep.detailBn : curStep.detailEn}
            </p>
            <pre className="overflow-x-auto rounded bg-black/50 px-2.5 py-2 font-mono-code text-[11px] text-sky-300">
              {curStep.wire}
            </pre>
          </div>

          {/* Attack simulator */}
          <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {lang === "bn" ? "সিকিউরিটি অ্যাটাক সিমুলেটর" : "Security Attack Simulator"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "none", label: lang === "bn" ? "সুরক্ষিত BFF + DPoP" : "Hardened BFF + DPoP" },
                  { id: "nopkce", label: "PKCE Downgrade" },
                  { id: "algconf", label: "RS256 → HS256 Confusion" },
                  { id: "dpop", label: lang === "bn" ? "টোকেন চুরি (DPoP বনাম Bearer)" : "Stolen Token (Bearer vs DPoP)" },
                ] as { id: typeof attackMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAttackMode(opt.id)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    attackMode === opt.id
                      ? opt.id === "none"
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-300"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex items-start gap-2 pt-1 text-xs leading-relaxed">
              {attackMode === "none" ? (
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
              )}
              <span className="text-[var(--text-muted)]">
                {attackMode === "none" &&
                  (lang === "bn"
                    ? "নিরাপদ: ব্রাউজার JS কোনো টোকেন দেখে না; `at+jwt` টাইপ, `iss`, `aud` ও DPoP কি-বাউন্ডিং সব সক্রিয়।"
                    : "Safe: browser JS never touches tokens; `typ=at+jwt`, `iss`, `aud`, and DPoP key binding are all enforced.")}
                {attackMode === "nopkce" &&
                  (lang === "bn"
                    ? "ঝুঁকি! অথ রিকোয়েস্টে `code_challenge` না থাকলেও যদি AS টোকেন দেয়, তবে চুরি হওয়া `code` দিয়ে অ্যাটাকার লগইন করে ফেলবে। ফিক্স: `code_challenge` না থাকলে `code_verifier` প্রত্যাখ্যান করো।"
                    : "Vulnerable! If the AS ignores an absent `code_challenge` during token exchange, stolen codes can be redeemed. Fix: strictly reject PKCE downgrade per RFC 9700.")}
                {attackMode === "algconf" &&
                  (lang === "bn"
                    ? "গুরুতর! পাবলিক RSA কি-কে HMAC secret বানিয়ে অ্যাটাকার ভুয়া `HS256` JWT সাইন করে (CVE-2022-29217)। ফিক্স: typed key import ও শুধু asymmetric allowlist (`RS256`/`ES256`)।"
                    : "Critical! Attacker signs a forged `HS256` JWT using your public RSA key (CVE-2022-29217). Fix: enforce typed keys and strict asymmetric allowlist (`RS256`/`ES256`).")}
                {attackMode === "dpop" &&
                  (lang === "bn"
                    ? "সাধারণ Bearer টোকেন লিক হলে অ্যাটাকার ব্যবহার করতে পারে; কিন্তু DPoP (`RFC 9449`) থাকলে ক্লায়েন্টের প্রাইভেট কি-স্বাক্ষরিত প্রুফ ছাড়া API সাথে সাথে `401 Unauthorized` দেয়!"
                    : "A leaked plain Bearer token works for anyone; with DPoP (`RFC 9449`), presenting the token without a matching private-key proof fails immediately with `401`!")}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3 font-mono-code text-[11px] text-slate-300">
            <span className="text-slate-500">traceparent: </span>
            <span className="text-emerald-400">00</span>-
            <span className="text-sky-400">4bf92f3577b34da6a3ce929d0e0e4736</span>-
            <span className="text-amber-300">{curSpan.spanId}</span>-
            <span className="text-violet-400">01</span>
          </div>

          {/* Waterfall */}
          <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
            {TRACE_SPANS.map((sp, idx) => {
              const leftPct = (sp.startMs / 420) * 100;
              const widthPct = Math.max(2, (sp.durMs / 420) * 100);
              return (
                <button
                  key={sp.spanId}
                  type="button"
                  onClick={() => setSelectedSpan(idx)}
                  className={`grid w-full grid-cols-[130px_1fr_54px] items-center gap-2 rounded-md border px-2 py-1.5 text-left text-[11px] transition cursor-pointer ${
                    selectedSpan === idx
                      ? "border-sky-500 bg-sky-500/10"
                      : "border-transparent hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="truncate font-mono-code font-bold text-[var(--text)]">
                    {sp.service}
                  </span>
                  <div className="relative h-4 overflow-hidden rounded bg-slate-800/70">
                    <div
                      className={`absolute top-0 bottom-0 rounded ${sp.color}`}
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    />
                  </div>
                  <span className="text-right font-mono-code text-[var(--text-muted)]">
                    {sp.durMs}ms
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3 text-xs leading-relaxed">
            <div className="font-mono-code text-[11px] font-bold text-sky-600 dark:text-sky-400">
              {curSpan.service} · {curSpan.op} (parent: {curSpan.parentId.slice(-6)})
            </div>
            <p className="mt-1 text-[var(--text-muted)]">
              {lang === "bn" ? curSpan.noteBn : curSpan.noteEn}
            </p>
          </div>

          {/* Baggage security toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3 text-xs">
            <div className="flex items-start gap-2 max-w-xl">
              {safeBaggage ? (
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
              )}
              <span className="text-[var(--text-muted)]">
                {safeBaggage
                  ? lang === "bn"
                    ? "নিরাপদ Baggage: কেবল allowlisted `tenant_tier` কপি হয়; থার্ড-পার্টি API কলে হেডার স্ট্রিপ করা হয় এবং কখনোই Secret/UserID মেট্রিক লেবেলে যায় না।"
                    : "Safe Baggage: only allowlisted `tenant_tier` is copied; external proxies strip Baggage and secrets/user_ids never hit metric labels."
                  : lang === "bn"
                    ? "বিপদ! অবিশ্বাসী ক্লায়েন্ট `baggage: user_id=rand_9921,api_key=...` পাঠিয়েছে — এটি থার্ড-পার্টি API-তে লিক হচ্ছে এবং মেট্রিক কার্ডিনালিটি বিস্ফোরণ ঘটাচ্ছে!"
                    : "Danger! Untrusted caller injected `baggage: user_id=rand_9921,api_key=...` — leaking to third-party APIs and exploding telemetry cardinality!"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSafeBaggage((v) => !v)}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-bold hover:border-emerald-500 cursor-pointer"
            >
              {safeBaggage
                ? lang === "bn"
                  ? "Unsafe Baggage দেখো"
                  : "Simulate Unsafe Baggage"
                : lang === "bn"
                  ? "Allowlist অন করো"
                  : "Enable Allowlist"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
