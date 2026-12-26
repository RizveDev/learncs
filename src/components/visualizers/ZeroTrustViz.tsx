"use client";

import React, { useState } from "react";
import { ShieldAlert, ShieldCheck, ArrowRight, Ban } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function ZeroTrustViz() {
  const { lang } = useApp();
  const [zt, setZt] = useState(true);

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
        <button onClick={() => setZt(false)} className={`rounded-md px-3 py-1.5 cursor-pointer ${!zt ? "bg-rose-600 text-white" : "text-[var(--text-muted)]"}`}>
          Legacy Flat VPN
        </button>
        <button onClick={() => setZt(true)} className={`rounded-md px-3 py-1.5 cursor-pointer ${zt ? "bg-emerald-600 text-white" : "text-[var(--text-muted)]"}`}>
          Zero Trust (mTLS + RBAC)
        </button>
      </div>

      <div className={`grid items-center gap-3 rounded-2xl border-2 p-5 sm:grid-cols-5 ${zt ? "border-emerald-500/60 bg-emerald-500/5" : "border-rose-500/60 bg-rose-500/5"}`}>
        <div className="rounded-xl border border-rose-500/60 bg-rose-500/15 p-3 text-center text-xs font-bold">
          Breached Edge App
        </div>
        <div className="flex justify-center">
          {zt ? <Ban className="h-6 w-6 text-emerald-500" /> : <ArrowRight className="h-6 w-6 text-rose-500" />}
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center text-xs font-bold">
          {zt ? "Policy Gate (mTLS + Scope Check)" : "No Internal Check!"}
        </div>
        <div className="flex justify-center">
          {zt ? <Ban className="h-6 w-6 text-emerald-500" /> : <ArrowRight className="h-6 w-6 text-rose-500" />}
        </div>
        <div className={`rounded-xl border p-3 text-center text-xs font-bold ${zt ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "border-rose-500 bg-rose-500/20 text-rose-700 dark:text-rose-300"}`}>
          {zt ? "Prod DB (Protected!)" : "💥 Prod DB EXFILTRATED"}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs font-semibold">
        {zt ? <ShieldCheck className="h-4 w-4 text-emerald-500" /> : <ShieldAlert className="h-4 w-4 text-rose-500" />}
        {zt
          ? lang === "bn" ? "মাইক্রো-সেগমেন্টেশন ও mTLS থাকায় কম্প্রোমাইজড সার্ভিস থেকে DB-তে যাওয়া ব্লক হয়েছে!" : "mTLS + least-privilege policy blocks lateral movement immediately!"
          : lang === "bn" ? "ফ্ল্যাট VPN-এ একবার ঢুকলেই ভেতরের সব ডেটাবেসে সরাসরি অ্যাক্সেস মিলে যায়!" : "Once inside a flat VPN, an attacker pivots straight into production databases."}
      </div>
    </div>
  );
}
