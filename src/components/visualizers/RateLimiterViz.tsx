"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Zap, RefreshCw, ShieldCheck, ShieldAlert } from "lucide-react";
import { useApp } from "@/context/AppContext";

const CAP = 5;

export function RateLimiterViz() {
  const { lang } = useApp();
  const [tokens, setTokens] = useState(5);
  const [log, setLog] = useState<{ ok: boolean; msg: string }[]>([]);

  const send = (n: number) => {
    let rem = tokens;
    const nextLogs: { ok: boolean; msg: string }[] = [];
    for (let i = 0; i < n; i++) {
      if (rem >= 1) {
        rem -= 1;
        nextLogs.push({ ok: true, msg: "200 OK (1 token consumed)" });
      } else {
        nextLogs.push({ ok: false, msg: "429 Too Many Requests (BLOCKED!)" });
      }
    }
    setTokens(rem);
    setLog((prev) => [...nextLogs.reverse(), ...prev].slice(0, 5));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => send(1)} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer">
          <Zap className="h-3.5 w-3.5" /> Send Request
        </button>
        <button onClick={() => send(3)} className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer">
          Burst 3×
        </button>
        <button onClick={() => setTokens((t) => Math.min(CAP, t + 1))} className="inline-flex items-center gap-1 rounded-lg border border-blue-500/60 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 cursor-pointer">
          <RefreshCw className="h-3.5 w-3.5" /> Refill (+1)
        </button>
      </div>

      {/* Bucket */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="mb-2 flex justify-between text-xs font-bold">
            <span>Token Bucket</span>
            <span className="font-mono-code text-emerald-600 dark:text-emerald-400">{tokens} / {CAP}</span>
          </div>
          <div className="flex gap-2">
            {Array.from({ length: CAP }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ scale: i < tokens ? 1 : 0.85, opacity: i < tokens ? 1 : 0.25 }}
                className="h-10 flex-1 rounded-xl border-2 border-emerald-500 bg-emerald-500/25"
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-1.5 text-xs font-mono-code">
          <div className="font-sans font-bold">{lang === "bn" ? "সাম্প্রতিক রিকোয়েস্ট লগ" : "Recent Responses"}</div>
          {log.length === 0 ? (
            <div className="text-[var(--text-muted)]">{lang === "bn" ? "বাটনে ক্লিক করে রিকোয়েস্ট পাঠাও" : "Click Send Request to test"}</div>
          ) : (
            log.map((l, i) => (
              <div key={i} className={`flex items-center gap-1.5 rounded px-2 py-1 ${l.ok ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>
                {l.ok ? <ShieldCheck className="h-3.5 w-3.5" /> : <ShieldAlert className="h-3.5 w-3.5" />}
                {l.msg}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
