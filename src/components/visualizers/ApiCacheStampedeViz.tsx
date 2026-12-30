"use client";

import React, { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  Database,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

type DefenseMode = "none" | "jitter" | "singleflight" | "xfetch";
type ApiStyle = "rest" | "grpc" | "graphql";

interface SimResult {
  dbQueries: number;
  cacheHits: number;
  staleServed: number;
  p99Ms: number;
  dbCpuPct: number;
  status: "crash" | "warn" | "safe";
  noteBn: string;
  noteEn: string;
}

function runStampedeSim(users: number, mode: DefenseMode): SimResult {
  if (mode === "none") {
    const dbQueries = users;
    const dbCpuPct = Math.min(100, Math.round((dbQueries / 140) * 100));
    return {
      dbQueries,
      cacheHits: 0,
      staleServed: 0,
      p99Ms: 120 + users * 4,
      dbCpuPct,
      status: dbQueries >= 100 ? "crash" : "warn",
      noteBn: `${dbQueries} জন ইউজার ঠিক একই মিলিসেকেন্ডে মিস পেয়ে মূল ডেটাবেসে দৌড় দিয়েছে — থাণ্ডারিং হার্ড / Stampede!`,
      noteEn: `All ${dbQueries} concurrent requests missed simultaneously and slammed the primary DB — classic Cache Stampede!`,
    };
  }
  if (mode === "jitter") {
    const wave = Math.max(18, Math.round(users * 0.22));
    return {
      dbQueries: wave,
      cacheHits: users - wave,
      staleServed: 0,
      p99Ms: 95 + Math.round(wave * 1.6),
      dbCpuPct: Math.min(100, Math.round((wave / 180) * 100)),
      status: wave > 90 ? "warn" : "safe",
      noteBn: `TTL Jitter অনেক কি-এর একসাথে এক্সপায়ার (Avalanche) ঠেকায়, কিন্তু একটি অতি-জনপ্রিয় Hot Key-তে এখনো ${wave}টি ডুপ্লিকেট রিকোয়েস্ট DB-তে যেতে পারে।`,
      noteEn: `TTL Jitter spreads batch expirations (prevents Avalanche), yet a single super-hot key can still leak ~${wave} duplicate misses to the DB.`,
    };
  }
  if (mode === "singleflight") {
    return {
      dbQueries: 1,
      cacheHits: users - 1,
      staleServed: 0,
      p99Ms: 48,
      dbCpuPct: 8,
      status: "safe",
      noteBn: `Singleflight / Lua Lock কেবল ১ জন লিডারকে ডেটাবেসে পাঠিয়েছে; বাকি ${users - 1}টি রিকোয়েস্ট একই ফলাফল শেয়ার করেছে!`,
      noteEn: `Singleflight / Lua atomic lock sent exactly 1 leader query to the DB; the other ${users - 1} waiters coalesced onto that single flight!`,
    };
  }
  return {
    dbQueries: 1,
    cacheHits: users - 1,
    staleServed: Math.max(1, Math.round(users * 0.14)),
    p99Ms: 14,
    dbCpuPct: 6,
    status: "safe",
    noteBn: `XFetch (Probabilistic Early Refresh) কোনো লক ছাড়াই এক্সপায়ারের একটু আগে ১টি রিকোয়েস্ট দিয়ে ব্যাকগ্রাউন্ডে ক্যাশ রিফ্রেশ করেছে; বাকি সবাই তাৎক্ষণিক উত্তর পেয়েছে (P99 = 14ms)!`,
    noteEn: `XFetch triggered 1 lock-free background refresh before expiry; concurrent readers got instant slightly-stale hits (P99 = 14ms) with zero lock contention!`,
  };
}

const API_DATA: Record<
  ApiStyle,
  {
    label: string;
    wireBytes: number;
    roundTrips: number;
    cdnCache: string;
    streamMode: string;
    payloadSample: string;
    bestBn: string;
    bestEn: string;
    riskBn: string;
    riskEn: string;
  }
> = {
  rest: {
    label: "REST + RFC 9457",
    wireBytes: 642,
    roundTrips: 2,
    cdnCache: "Native (GET + ETag)",
    streamMode: "SSE / Webhooks",
    payloadSample: `HTTP/1.1 409 Conflict
Content-Type: application/problem+json
ETag: "menu-v14"

{
  "type": "https://api.food.test/probs/sold-out",
  "title": "Item Sold Out",
  "status": 409,
  "detail": "Kacchi Biryani stock is 0",
  "instance": "/orders/ord_881"
}`,
    bestBn: "পাবলিক API, ব্রাউজার ক্লায়েন্ট, HTTP/CDN ক্যাশিং ও সহজ ডিবাগিং।",
    bestEn: "Public APIs, browser clients, native HTTP/CDN caching & broad interoperability.",
    riskBn: "একাধিক রিসোর্স আনতে Over-fetching বা বারবার রাউন্ড-ট্রিপ (Under-fetching)।",
    riskEn: "Over-fetching or extra round-trips (under-fetching) across nested views.",
  },
  grpc: {
    label: "gRPC + Protobuf",
    wireBytes: 128,
    roundTrips: 1,
    cdnCache: "No (Binary POST)",
    streamMode: "4 Native Modes (Bi-di)",
    payloadSample: `// order.proto (HTTP/2 multiplexed + Deadline)
rpc PlaceOrder(OrderReq) returns (OrderRes);
// Wire: field#1 varint(881) field#2 bytes("kacchi")
// Metadata: grpc-timeout: 150m
// Custom binary header MUST end in "-bin"`,
    bestBn: "অভ্যন্তরীণ মাইক্রোসার্ভিস (Order ↔ Payment), লো-ল্যাটেন্সি, স্ট্রিমিং ও কঠোর টাইপ কন্ট্রাক্ট।",
    bestEn: "Internal service-to-service hops, low latency, bi-di streaming & strict contracts.",
    riskBn: "সরাসরি ব্রাউজারে gRPC-Web/Connect লাগে; ক্যান্সেলেশন আগের side-effect rollback করে না।",
    riskEn: "Needs gRPC-Web/Connect for browsers; cancellation never rolls back committed side-effects.",
  },
  graphql: {
    label: "GraphQL + Trusted Doc",
    wireBytes: 245,
    roundTrips: 1,
    cdnCache: "GET + Trusted Doc Hash",
    streamMode: "Subscriptions (WS)",
    payloadSample: `# Client sends ONLY SHA-256 hash in production
GET /graphql?extensions={"persistedQuery":
  {"sha256Hash":"9c4a...e2"}}
# Response: exact fields requested, nullable-by-default
{ "data": { "menu": { "name": "Kacchi", "price": 320 } } }`,
    bestBn: "জটিল মোবাইল/ওয়েব ড্যাশবোর্ড যেখানে ঠিক যতটুকু ডেটা দরকার ততটুকুই চাই।",
    bestEn: "Complex UI/mobile views needing exact field selection across many graphs.",
    riskBn: "N+1 কোয়েরি (DataLoader চাই), Alias/Depth/Batch DoS — শুধু request-count rate limit ব্যর্থ হয়।",
    riskEn: "N+1 explosion (needs DataLoader) & alias/depth DoS — network rate limits fail.",
  },
};

export function ApiCacheStampedeViz() {
  const { lang } = useApp();
  const pathname = usePathname();
  const defaultTab: "stampede" | "protocol" = pathname.includes("rest-grpc-graphql")
    ? "protocol"
    : "stampede";
  const [tab, setTab] = useState<"stampede" | "protocol">(defaultTab);
  const [users, setUsers] = useState(500);
  const [mode, setMode] = useState<DefenseMode>("none");
  const [burstCount, setBurstCount] = useState(1);
  const [apiStyle, setApiStyle] = useState<ApiStyle>("rest");

  const sim = useMemo(() => runStampedeSim(users, mode), [users, mode]);
  const api = API_DATA[apiStyle];

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1">
          <button
            type="button"
            onClick={() => setTab("stampede")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              tab === "stampede"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            {lang === "bn" ? "Redis Stampede ল্যাব" : "Redis Stampede Lab"}
          </button>
          <button
            type="button"
            onClick={() => setTab("protocol")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              tab === "protocol"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            {lang === "bn" ? "REST vs gRPC vs GraphQL" : "REST vs gRPC vs GraphQL"}
          </button>
        </div>
        <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {tab === "stampede" ? `burst #${burstCount}` : "wire comparison"}
        </span>
      </div>

      {tab === "stampede" ? (
        <div className="space-y-4">
          {/* Controls */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>
                  {lang === "bn"
                    ? "একসাথে আসা ইউজার (TTL expiry মুহূর্তে)"
                    : "Concurrent users at TTL expiry"}
                </span>
                <span className="font-mono-code text-emerald-500">{users}</span>
              </div>
              <input
                type="range"
                min={50}
                max={1000}
                step={50}
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setBurstCount((c) => c + 1)}
                  className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-500 cursor-pointer"
                >
                  <Play className="h-3 w-3" />
                  {lang === "bn" ? "ফ্ল্যাশ-সেল ট্রাফিক ছাড়ো" : "Fire Flash-Sale Burst"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUsers(500);
                    setMode("none");
                    setBurstCount(1);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  {lang === "bn" ? "রিসেট" : "Reset"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              {(
                [
                  { id: "none", label: lang === "bn" ? "সুরক্ষা নেই" : "No Defense" },
                  { id: "jitter", label: "TTL Jitter" },
                  { id: "singleflight", label: "Singleflight / Lua" },
                  { id: "xfetch", label: "XFetch (Early)" },
                ] as { id: DefenseMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`rounded-md border px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                    mode === opt.id
                      ? opt.id === "none"
                        ? "border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-300"
                        : "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                <Database className="h-3 w-3" /> DB Queries
              </div>
              <div
                className={`mt-1 font-mono-code text-xl font-black ${
                  sim.dbQueries > 50 ? "text-rose-500" : "text-emerald-500"
                }`}
              >
                {sim.dbQueries}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                Cache Hits / Shared
              </div>
              <div className="mt-1 font-mono-code text-xl font-black text-sky-500">
                {sim.cacheHits}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                P99 Latency
              </div>
              <div
                className={`mt-1 font-mono-code text-xl font-black ${
                  sim.p99Ms > 250 ? "text-rose-500" : "text-emerald-500"
                }`}
              >
                {sim.p99Ms}ms
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                DB CPU Load
              </div>
              <div
                className={`mt-1 font-mono-code text-xl font-black ${
                  sim.dbCpuPct >= 80
                    ? "text-rose-500"
                    : sim.dbCpuPct >= 40
                      ? "text-amber-500"
                      : "text-emerald-500"
                }`}
              >
                {sim.dbCpuPct}%
              </div>
            </div>
          </div>

          {/* Visual Flow Bar */}
          <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3.5 text-xs text-slate-200">
            <div className="flex items-center justify-between font-mono-code text-[11px]">
              <span>Primary DB Pressure</span>
              <span className={sim.status === "crash" ? "text-rose-400" : sim.status === "warn" ? "text-amber-400" : "text-emerald-400"}>
                {sim.status === "crash"
                  ? "OVERLOAD / OUTAGE"
                  : sim.status === "warn"
                    ? "HIGH RISK"
                    : "HEALTHY"}
              </span>
            </div>
            <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full transition-all duration-300 ${
                  sim.status === "crash"
                    ? "bg-rose-500"
                    : sim.status === "warn"
                      ? "bg-amber-400"
                      : "bg-emerald-500"
                }`}
                style={{ width: `${Math.max(4, sim.dbCpuPct)}%` }}
              />
            </div>
            <div className="flex items-start gap-2 pt-1 text-[12px] leading-relaxed">
              {sim.status === "safe" ? (
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              )}
              <span>{lang === "bn" ? sim.noteBn : sim.noteEn}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(["rest", "grpc", "graphql"] as ApiStyle[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setApiStyle(s)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  apiStyle === s
                    ? "border-sky-500 bg-sky-500/15 text-sky-700 dark:text-sky-300"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {API_DATA[s].label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Payload Size</div>
              <div className="mt-0.5 font-mono-code text-base font-black text-sky-500">
                {api.wireBytes} B
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Round-Trips</div>
              <div className="mt-0.5 font-mono-code text-base font-black text-emerald-500">
                {api.roundTrips} RTT
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">HTTP / CDN Cache</div>
              <div className="mt-0.5 text-xs font-bold text-[var(--text)]">{api.cdnCache}</div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Streaming</div>
              <div className="mt-0.5 text-xs font-bold text-[var(--text)]">{api.streamMode}</div>
            </div>
          </div>

          <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3 font-mono-code text-[11px] leading-relaxed text-emerald-300">
            {api.payloadSample}
          </pre>

          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] p-3">
              <div className="font-bold text-emerald-700 dark:text-emerald-300">
                {lang === "bn" ? "কখন সেরা পছন্দ" : "Best Fit"}
              </div>
              <p className="mt-1 leading-relaxed text-[var(--text-muted)]">
                {lang === "bn" ? api.bestBn : api.bestEn}
              </p>
            </div>
            <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.06] p-3">
              <div className="font-bold text-amber-700 dark:text-amber-300">
                {lang === "bn" ? "প্রধান সতর্কতা / ফাঁদ" : "Primary Trade-off / Trap"}
              </div>
              <p className="mt-1 leading-relaxed text-[var(--text-muted)]">
                {lang === "bn" ? api.riskBn : api.riskEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
