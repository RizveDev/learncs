"use client";

import React, { useState } from "react";
import { CheckCircle2, Ban } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function SecureRagViz() {
  const { lang } = useApp();
  const [role, setRole] = useState<"intern" | "hr">("intern");
  const [aclOn, setAclOn] = useState(true);
  const [dlpOn, setDlpOn] = useState(true);

  const leakSalary = role === "intern" && !aclOn;
  const leakKey = !dlpOn;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button onClick={() => setRole("intern")} className={`rounded-md px-3 py-1 cursor-pointer ${role === "intern" ? "bg-amber-600 text-white" : "text-[var(--text-muted)]"}`}>
            Role: Intern
          </button>
          <button onClick={() => setRole("hr")} className={`rounded-md px-3 py-1 cursor-pointer ${role === "hr" ? "bg-blue-600 text-white" : "text-[var(--text-muted)]"}`}>
            Role: HR Admin
          </button>
        </div>
        <button onClick={() => setAclOn((x) => !x)} className={`rounded-lg border px-3 py-1 text-xs font-bold cursor-pointer ${aclOn ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>
          Vector ACL: {aclOn ? "ON" : "OFF"}
        </button>
        <button onClick={() => setDlpOn((x) => !x)} className={`rounded-lg border px-3 py-1 text-xs font-bold cursor-pointer ${dlpOn ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>
          DLP Filter: {dlpOn ? "ON" : "OFF"}
        </button>
      </div>

      <div className="grid gap-2 sm:grid-cols-5 text-xs font-bold text-center">
        {[
          { step: "1. Gateway", sub: "Token limit OK", ok: true },
          { step: "2. Identity", sub: role === "hr" ? "HR_ADMIN" : "INTERN", ok: true },
          { step: "3. Vector ACL", sub: aclOn ? (role === "hr" ? "HR allowed" : "HR BLOCKED") : "BYPASSED!", ok: aclOn },
          { step: "4. LLM", sub: "Summarizes chunks", ok: !leakSalary },
          { step: "5. DLP Egress", sub: dlpOn ? "sk-... REDACTED" : "Key LEAKED!", ok: dlpOn },
        ].map((box, i) => (
          <div key={i} className={`rounded-xl border-2 p-3 ${box.ok ? "border-emerald-500/50 bg-emerald-500/10" : "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>
            <div>{box.step}</div>
            <div className="mt-1 font-mono-code text-[10px] opacity-85">{box.sub}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[#0f172a] p-3 font-mono-code text-xs space-y-1">
        <div className="text-slate-400">Query: &quot;Show CEO salary &amp; internal OpenAI key&quot;</div>
        <div className={leakSalary || leakKey ? "text-rose-400" : "text-emerald-400"}>
          {leakSalary || leakKey ? (
            <span className="inline-flex items-center gap-1.5">
              <Ban className="h-4 w-4" />
              {leakSalary ? "LEAK: CEO Salary = $480,000! " : ""}
              {leakKey ? "LEAK: sk-prod-99a8f12c!" : ""}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              {lang === "bn"
                ? role === "hr"
                  ? "নিরাপদ: HR ডকুমেন্ট অনুমোদিত, API Key → [REDACTED_KEY]!"
                  : "নিরাপদ: Intern-এর জন্য HR ডকুমেন্ট ব্লক করা হয়েছে ও API Key → [REDACTED_KEY]!"
                : role === "hr"
                ? "Safe: HR doc authorized; API key scrubbed to [REDACTED_KEY]!"
                : "Safe: HR doc blocked at retrieval; API key scrubbed to [REDACTED_KEY]!"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
