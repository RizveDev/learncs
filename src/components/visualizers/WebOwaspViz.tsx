"use client";

import React, { useState } from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

const ATTACKS = {
  sqli: {
    name: "SQL Injection",
    payload: `' OR '1'='1' --`,
    vuln: { bn: "String concat → `SELECT * FROM users WHERE name='' OR '1'='1'` → সব ইউজার লিক!", en: "Raw concatenation turns data into SQL → dumps all rows!" },
    safe: { bn: "Parameterized query → ইনপুটকে শুধু লিটারাল টেক্সট ধরে → শূন্য ম্যাচ!", en: "Parameterized binding treats payload as pure string literal → blocked!" },
  },
  idor: {
    name: "IDOR / BOLA",
    payload: `GET /api/invoices/1043 (other tenant!)`,
    vuln: { bn: "শুধু `WHERE id=1043` চেক করা হলো → অন্য কোম্পানির ইনভয়েস ডাউনলোড!", en: "Checks only `id=1043` → returns another tenant's invoice!" },
    safe: { bn: "`WHERE id=1043 AND owner_id=@authUser` (বা Postgres RLS) → `403/404`!", en: "Enforces `owner_id=@authUser` (or RLS) → denied cleanly!" },
  },
  ssrf: {
    name: "SSRF",
    payload: `fetch("http://169.254.169.254/latest/meta-data/")`,
    vuln: { bn: "সার্ভার নিজেই ক্লাউড মেটাডেটা থেকে IAM টোকেন চুরি করে এনে দিল!", en: "Server fetches cloud metadata endpoint and leaks IAM credentials!" },
    safe: { bn: "Egress Allowlist + private/link-local IP ব্লক → রিকোয়েস্ট ড্রপ!", en: "Strict domain allowlist & RFC1918/link-local block → dropped!" },
  },
};

export function WebOwaspViz() {
  const { lang } = useApp();
  const [atk, setAtk] = useState<keyof typeof ATTACKS>("sqli");
  const [defended, setDefended] = useState(false);
  const info = ATTACKS[atk];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(ATTACKS) as (keyof typeof ATTACKS)[]).map((k) => (
            <button key={k} onClick={() => setAtk(k)} className={`rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer ${atk === k ? "border-rose-500 bg-rose-500 text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"}`}>
              {ATTACKS[k].name}
            </button>
          ))}
        </div>
        <button onClick={() => setDefended((d) => !d)} className={`rounded-lg px-3 py-1.5 text-xs font-bold text-white cursor-pointer ${defended ? "bg-emerald-600" : "bg-amber-600"}`}>
          {defended ? "Mode: Defended ✓" : "Mode: Vulnerable ⚠"}
        </button>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[#1e1e1e] p-3 font-mono-code text-xs text-rose-300">
        Payload: {info.payload}
      </div>

      <div className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-sm font-semibold ${defended ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300"}`}>
        {defended ? <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" /> : <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />}
        <span>{defended ? info.safe[lang] : info.vuln[lang]}</span>
      </div>
    </div>
  );
}
