"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

const PACKETS = [
  { dir: "r", layer: "TCP", label: "1. SYN (seq=100)", note: { bn: "ক্লায়েন্ট কানেকশন শুরু করতে চায়", en: "Client initiates connection" } },
  { dir: "l", layer: "TCP", label: "2. SYN-ACK (seq=300, ack=101)", note: { bn: "সার্ভার প্রস্তুত, নিজের seq জানাল", en: "Server accepts & sends its seq" } },
  { dir: "r", layer: "TCP", label: "3. ACK (ack=301)", note: { bn: "TCP ESTABLISHED (1-RTT শেষ!)", en: "TCP ESTABLISHED (1 RTT done)" } },
  { dir: "r", layer: "TLS", label: "4. ClientHello + KeyShare", note: { bn: "TLS 1.3 সাইফার ও কী-শেয়ার পাঠানো হলো", en: "TLS 1.3 ciphers & DH key share" } },
  { dir: "l", layer: "TLS", label: "5. ServerHello + Cert + Finished", note: { bn: "সার্টিফিকেট ভেরিফাই ও সেশন কী তৈরি (আর মাত্র 1-RTT!)", en: "Cert verified & session keys derived (1 RTT!)" } },
  { dir: "r", layer: "HTTPS", label: "6. 🔒 Encrypted GET /api/data", note: { bn: "এখন সব ডেটা সম্পূর্ণ এনক্রিপ্টেড!", en: "All application traffic is now encrypted!" } },
];

export function TcpTlsViz() {
  const { lang } = useApp();
  const [step, setStep] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {PACKETS.map((_, i) => (
            <button
              key={i}
              aria-label={`Step ${i + 1}`}
              onClick={() => setStep(i)}
              className={`h-7 w-7 rounded-lg border text-xs font-bold cursor-pointer transition ${
                i === step ? "border-cyan-500 bg-cyan-500 text-white" : i < step ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <button
          onClick={() => setStep((s) => (s + 1) % PACKETS.length)}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
        >
          {lang === "bn" ? "পরের প্যাকেট →" : "Next Packet →"}
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          <span>Client (Browser)</span>
          <span>Server (:443)</span>
        </div>
        <div className="space-y-2">
          {PACKETS.slice(0, step + 1).map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: p.dir === "r" ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-mono-code font-semibold ${
                p.layer === "HTTPS"
                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : p.layer === "TLS"
                  ? "border-violet-500/50 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-cyan-500/50 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
              }`}
            >
              <span className="flex items-center gap-1.5">
                {p.layer === "HTTPS" ? <Lock className="h-3.5 w-3.5" /> : p.layer === "TLS" ? <ShieldCheck className="h-3.5 w-3.5" /> : null}
                {p.label}
              </span>
              {p.dir === "r" ? <ArrowRight className="h-4 w-4 shrink-0" /> : <ArrowLeft className="h-4 w-4 shrink-0" />}
            </motion.div>
          ))}
        </div>
      </div>

      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium">
        {PACKETS[step].note[lang]}
      </p>
    </div>
  );
}
