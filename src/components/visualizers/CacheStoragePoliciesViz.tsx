"use client";

import React, { useState } from "react";
import { Database, Layers, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";

type PolicyId = "cache-aside" | "read-through" | "write-through" | "write-back" | "write-around";

const POLICIES: Record<
  PolicyId,
  {
    label: string;
    readFlow: string;
    writeFlow: string;
    consistency: string;
    writeLatency: string;
    riskBn: string;
    riskEn: string;
  }
> = {
  "cache-aside": {
    label: "Cache-Aside (Lazy)",
    readFlow: "App → Cache (miss) → DB → Populate Cache",
    writeFlow: "App → DB → Invalidate Cache Key",
    consistency: "Eventual (short window)",
    writeLatency: "Low",
    riskBn: "প্রথম রিডে মিস + Cache Stampede ঝুঁকি (Singleflight/Jitter লাগে)।",
    riskEn: "Cold-miss latency & Cache Stampede risk on hot keys.",
  },
  "read-through": {
    label: "Read-Through",
    readFlow: "App → Cache Layer → (miss) Cache loads DB",
    writeFlow: "App → DB + Sync/Invalidate",
    consistency: "Eventual",
    writeLatency: "Low",
    riskBn: "অ্যাপ কোড সরল থাকে, কিন্তু ক্যাশ প্রোভাইডারের ওপর নির্ভরশীল।",
    riskEn: "Simplifies app logic; couples caching layer to DB loader.",
  },
  "write-through": {
    label: "Write-Through",
    readFlow: "App → Cache (usually warm hit)",
    writeFlow: "App → Cache → Sync Write DB → OK",
    consistency: "Stronger",
    writeLatency: "Higher (2 hops)",
    riskBn: "ডেটা লস হয় না, কিন্তু কখনো না-পড়া ডেটাও ক্যাশে জায়গা দখল করে।",
    riskEn: "No stale writes, but writes incur double hop and pollute cache.",
  },
  "write-back": {
    label: "Write-Back (Behind)",
    readFlow: "App → Cache (instant hit)",
    writeFlow: "App → Cache → OK → Async Batch Flush DB",
    consistency: "Eventual (lag)",
    writeLatency: "Ultra-low",
    riskBn: "ক্যাশ ক্র্যাশ করলে আন-ফ্লাশড ডেটা হারিয়ে যাওয়ার বড় ঝুঁকি!",
    riskEn: "Data loss risk if cache node crashes before async DB flush.",
  },
  "write-around": {
    label: "Write-Around",
    readFlow: "App → Cache (miss) → DB → Cache",
    writeFlow: "App → DB directly (skip cache)",
    consistency: "Good for rare reads",
    writeLatency: "Low",
    riskBn: "লগ বা অডিটের মতো রাইট-হেভি ডেটায় ক্যাশ দূষণ রোধ করে; সদ্য লেখা ডেটা প্রথম রিডে মিস হয়।",
    riskEn: "Prevents cache pollution for write-once data; immediate re-read misses.",
  },
};

export function CacheStoragePoliciesViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<"policy" | "eviction">("policy");
  const [policy, setPolicy] = useState<PolicyId>("cache-aside");
  const [evictAlgo, setEvictAlgo] = useState<"lru" | "lfu">("lru");
  const [entries, setEntries] = useState<{ key: string; freq: number; tick: number }[]>([
    { key: "A", freq: 3, tick: 1 },
    { key: "B", freq: 1, tick: 2 },
    { key: "C", freq: 2, tick: 3 },
  ]);
  const [tick, setTick] = useState(4);
  const [evictedMsg, setEvictedMsg] = useState<string | null>(null);

  const accessKey = (key: string) => {
    setTick((t) => t + 1);
    const exists = entries.find((e) => e.key === key);
    if (exists) {
      setEntries((prev) =>
        prev.map((e) => (e.key === key ? { ...e, freq: e.freq + 1, tick } : e)),
      );
      setEvictedMsg(lang === "bn" ? `HIT: ${key} অ্যাক্সেস হলো!` : `HIT: accessed ${key}`);
      return;
    }
    if (entries.length < 3) {
      setEntries((prev) => [...prev, { key, freq: 1, tick }]);
      setEvictedMsg(`MISS → inserted ${key}`);
      return;
    }
    const victim = [...entries].sort((a, b) =>
      evictAlgo === "lru" ? a.tick - b.tick : a.freq - b.freq || a.tick - b.tick,
    )[0];
    setEntries((prev) =>
      prev.filter((e) => e.key !== victim.key).concat({ key, freq: 1, tick }),
    );
    setEvictedMsg(
      lang === "bn"
        ? `MISS → ${evictAlgo.toUpperCase()} অনুযায়ী "${victim.key}" ইভিক্ট করে "${key}" রাখা হলো!`
        : `MISS → ${evictAlgo.toUpperCase()} evicted "${victim.key}" to insert "${key}"`,
    );
  };

  const p = POLICIES[policy];

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
          <Layers className="h-4 w-4 text-[#40a944]" />
          <span>
            {lang === "bn"
              ? "ক্যাশ পলিসি ও LRU/LFU ইভিকশন ল্যাব"
              : "Cache Policies & LRU/LFU Eviction Lab"}
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode("policy")}
            className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
              mode === "policy" ? "bg-[#40a944] text-white" : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "রাইট/রিড পলিসি" : "Policies"}
          </button>
          <button
            type="button"
            onClick={() => setMode("eviction")}
            className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
              mode === "eviction" ? "bg-[#40a944] text-white" : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "LRU vs LFU" : "LRU vs LFU"}
          </button>
        </div>
      </div>

      {mode === "policy" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(POLICIES) as PolicyId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setPolicy(id)}
                className={`rounded-full border px-3 py-1 text-xs font-bold cursor-pointer ${
                  policy === id
                    ? "border-[#40a944] bg-[#40a944] text-white"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
                }`}
              >
                {POLICIES[id].label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <div className="text-[10.5px] font-bold uppercase text-[#40a944]">READ PATH</div>
              <div className="mt-1 font-mono-code text-xs font-semibold text-[var(--text)]">{p.readFlow}</div>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <div className="text-[10.5px] font-bold uppercase text-amber-600 dark:text-amber-400">WRITE PATH</div>
              <div className="mt-1 font-mono-code text-xs font-semibold text-[var(--text)]">{p.writeFlow}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <span className="rounded-md bg-[var(--surface-alt)] px-2.5 py-1 font-semibold">
              Consistency: <strong>{p.consistency}</strong>
            </span>
            <span className="rounded-md bg-[var(--surface-alt)] px-2.5 py-1 font-semibold">
              Write Latency: <strong>{p.writeLatency}</strong>
            </span>
          </div>

          <p className="rounded-lg border border-amber-500/30 bg-amber-500/[0.08] px-3.5 py-2.5 text-xs text-[var(--text)]">
            <strong>{lang === "bn" ? "মূল ঝুঁকি / ট্রেড-অফ:" : "Key Trade-off:"}</strong>{" "}
            {lang === "bn" ? p.riskBn : p.riskEn}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(["lru", "lfu"] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setEvictAlgo(a)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold uppercase cursor-pointer ${
                    evictAlgo === a
                      ? "border-[#40a944] bg-[#40a944] text-white"
                      : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
                  }`}
                >
                  {a} (cap=3)
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setEntries([
                  { key: "A", freq: 3, tick: 1 },
                  { key: "B", freq: 1, tick: 2 },
                  { key: "C", freq: 2, tick: 3 },
                ]);
                setTick(4);
                setEvictedMsg(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {entries.map((e) => (
              <div
                key={e.key}
                className="flex flex-col items-center rounded-xl border border-[#40a944]/40 bg-[#eef8ef] p-3 dark:bg-[#1d311f]"
              >
                <Database className="h-4 w-4 text-[#40a944]" />
                <div className="mt-1 font-mono-code text-lg font-extrabold text-[var(--text)]">
                  Key {e.key}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  freq: {e.freq} · last: #{e.tick}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {["A", "B", "C", "D", "E"].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => accessKey(k)}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-bold hover:border-[#40a944] cursor-pointer"
              >
                get/put({k})
              </button>
            ))}
          </div>

          {evictedMsg && (
            <p className="rounded-lg bg-[var(--surface-alt)] px-3.5 py-2 font-mono-code text-xs font-semibold text-[#2f8a33] dark:text-[#6fcf73]">
              {evictedMsg}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
