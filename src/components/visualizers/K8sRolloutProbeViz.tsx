"use client";

import React, { useState } from "react";
import { AlertTriangle, Cpu, Layers, ShieldCheck, Timer } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function K8sRolloutProbeViz() {
  const { lang } = useApp();
  const [tab, setTab] = useState<"probes" | "shutdown">("probes");
  const [hasStartup, setHasStartup] = useState(true);
  const [cpuLimitOn, setCpuLimitOn] = useState(true);
  const [preStopSleep, setPreStopSleep] = useState(true);
  const [nativeSidecar, setNativeSidecar] = useState(true);

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1">
        <button
          type="button"
          onClick={() => setTab("probes")}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
            tab === "probes"
              ? "bg-cyan-600 text-white shadow-sm"
              : "text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          <Cpu className="h-3.5 w-3.5" />
          {lang === "bn" ? "Probes ও CPU Throttling" : "Probes & CPU Throttling"}
        </button>
        <button
          type="button"
          onClick={() => setTab("shutdown")}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
            tab === "shutdown"
              ? "bg-emerald-600 text-white shadow-sm"
              : "text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          <Timer className="h-3.5 w-3.5" />
          {lang === "bn" ? "Graceful Shutdown (preStop)" : "Graceful Shutdown (preStop)"}
        </button>
      </div>

      {tab === "probes" ? (
        <div className="space-y-3.5">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setHasStartup((v) => !v)}
              className={`rounded-lg border p-3 text-left text-xs transition cursor-pointer ${
                hasStartup
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-rose-500 bg-rose-500/10"
              }`}
            >
              <div className="font-bold">
                Startup Probe: {hasStartup ? "ON ✓" : "OFF ✗"}
              </div>
              <p className="mt-1 text-[var(--text-muted)]">
                {lang === "bn"
                  ? "স্লো-স্টার্ট অ্যাপ (৪৫s boot) চলাকালে Liveness/Readiness আটকে রাখে।"
                  : "Blocks liveness & readiness probes until slow boot finishes."}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setCpuLimitOn((v) => !v)}
              className={`rounded-lg border p-3 text-left text-xs transition cursor-pointer ${
                cpuLimitOn
                  ? "border-amber-500 bg-amber-500/10"
                  : "border-emerald-500 bg-emerald-500/10"
              }`}
            >
              <div className="font-bold">
                CPU Limit: {cpuLimitOn ? "500m (Throttled!)" : "Unset (Requests only)"}
              </div>
              <p className="mt-1 text-[var(--text-muted)]">
                {lang === "bn"
                  ? "খালি CPU থাকলেও CFS quota P99 ল্যাটেন্সি বাড়িয়ে দেয়!"
                  : "CFS quota throttles bursts even when the node has idle CPU."}
              </p>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Boot Result</div>
              <div
                className={`mt-1 font-mono-code font-black ${
                  hasStartup ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                {hasStartup ? "READY (45s)" : "CrashLoopBackOff"}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">CFS Throttled</div>
              <div
                className={`mt-1 font-mono-code font-black ${
                  cpuLimitOn ? "text-amber-500" : "text-emerald-500"
                }`}
              >
                {cpuLimitOn ? "38% periods" : "0%"}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">API P99</div>
              <div
                className={`mt-1 font-mono-code font-black ${
                  cpuLimitOn ? "text-amber-500" : "text-emerald-500"
                }`}
              >
                {cpuLimitOn ? "310ms" : "42ms"}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Liveness Rule</div>
              <div className="mt-1 font-mono-code font-bold text-[var(--text)]">
                Ignores Ready!
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3 text-xs leading-relaxed text-slate-300 flex items-start gap-2">
            {hasStartup && !cpuLimitOn ? (
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            )}
            <span>
              {!hasStartup
                ? lang === "bn"
                  ? "Startup Probe না থাকায় Liveness ৩০ সেকেন্ডেই অ্যাপ মেরে ফেলেছে → অনন্ত CrashLoopBackOff! (মনে রাখো: Liveness কখনো Readiness-এর জন্য অপেক্ষা করে না।)"
                  : "Without a Startup Probe, Liveness killed the booting app early -> infinite CrashLoopBackOff! Remember: Liveness does NOT wait for Readiness."
                : cpuLimitOn
                  ? lang === "bn"
                    ? "সতর্কতা: CPU request রাখো, কিন্তু অপ্রয়োজনীয় CPU limit দিলে নোডে খালি কোর থাকা সত্ত্বেও স্পাইকে P99 310ms হয়ে যাচ্ছে!"
                    : "Warning: CPU requests guarantee scheduling fairness, whereas tight CPU limits trigger Linux CFS throttling even on idle nodes."
                  : lang === "bn"
                    ? "আদর্শ প্রোডাকশন সেটআপ! Startup probe বুট রক্ষা করেছে, আর memory limit + CPU request (limit ছাড়া) স্মুথ P99 দিচ্ছে।"
                    : "Optimal production profile! Startup probe shields boot, and CPU requests + memory limits keep tail latency crisp."}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPreStopSleep((v) => !v)}
              className={`rounded-lg border p-3 text-left text-xs transition cursor-pointer ${
                preStopSleep
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-rose-500 bg-rose-500/10"
              }`}
            >
              <div className="font-bold">
                preStop Hook (`sleep 5`): {preStopSleep ? "ON ✓" : "OFF ✗"}
              </div>
              <p className="mt-1 text-[var(--text-muted)]">
                {lang === "bn"
                  ? "`EndpointSlice` আপডেট হওয়া পর্যন্ত SIGTERM আটকে রাখে।"
                  : "Drains traffic while `EndpointSlice` propagates asynchronously."}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setNativeSidecar((v) => !v)}
              className={`rounded-lg border p-3 text-left text-xs transition cursor-pointer ${
                nativeSidecar
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-amber-500 bg-amber-500/10"
              }`}
            >
              <div className="font-bold flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" />
                Native Sidecar (`restartPolicy: Always`): {nativeSidecar ? "ON" : "OFF"}
              </div>
              <p className="mt-1 text-[var(--text-muted)]">
                {lang === "bn"
                  ? "মূল কন্টেইনার বন্ধ হওয়ার পরই sidecar (Envoy/OTel) SIGTERM পায়।"
                  : "Delays sidecar SIGTERM until all main containers exit cleanly."}
              </p>
            </button>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3.5 font-mono-code text-[11px] space-y-1.5 text-slate-300">
            <div className="text-cyan-400">
              t=0s  kubectl delete pod → EndpointSlice(ready:false) [async] + kubelet preStop
            </div>
            <div className={preStopSleep ? "text-emerald-400" : "text-rose-400"}>
              {preStopSleep
                ? "t=0–5s  preStop drains old in-flight packets -> 0 dropped 502 errors!"
                : "t=0s    SIGTERM sent immediately while proxy still routes -> 502 BAD GATEWAY burst!"}
            </div>
            <div className={nativeSidecar ? "text-emerald-400" : "text-amber-400"}>
              {nativeSidecar
                ? "t=6s  Main app finishes flushing -> THEN Envoy/OTel sidecar receives SIGTERM (reverse order)."
                : "t=1s  Sidecar killed FIRST in random order -> app loses outbound network & drops traces!"}
            </div>
            <div className="text-slate-400">
              t=30s terminationGracePeriodSeconds expired → max +2s one-off extension → SIGKILL!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
