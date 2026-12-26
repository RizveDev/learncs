"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, AlertTriangle, ArrowDown, Boxes } from "lucide-react";
import { useApp } from "@/context/AppContext";

type ArchMode = "mud" | "clean";
type LayerKey = "domain" | "application" | "infrastructure";

interface LayerInfo {
  key: LayerKey;
  title: string;
  subtitle: { bn: string; en: string };
  allowed: { bn: string; en: string };
  forbidden: { bn: string; en: string };
  examples: string;
  colorClass: string;
}

const CLEAN_LAYERS: Record<LayerKey, LayerInfo> = {
  domain: {
    key: "domain",
    title: "Domain Layer (Core)",
    subtitle: {
      bn: "খাঁটি বিজনেস রুলস, Entities ও Value Objects — বাইরের কোনো ফ্রেমওয়ার্কের ওপর নির্ভরশীল নয়!",
      en: "Pure business rules, Entities & Value Objects — zero dependencies on databases or frameworks!",
    },
    allowed: {
      bn: "শুধু নিজস্ব ভাষা (C# / Rust / Go স্ট্যান্ডার্ড লাইব্রেরি)",
      en: "Pure language primitives & domain invariants only",
    },
    forbidden: {
      bn: "EF Core, SQL, HTTP, Redis, Stripe SDK, ASP.NET",
      en: "EF Core, SQL, HTTP, Redis, Stripe SDK, ASP.NET",
    },
    examples: "Order, Money, OrderStatus, DomainException",
    colorClass: "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100",
  },
  application: {
    key: "application",
    title: "Application Layer (Use Cases)",
    subtitle: {
      bn: "কাজের ধাপ সমন্বয় করে (Use Cases) এবং Interface/Port ঘোষণা করে (DIP)।",
      en: "Orchestrates use cases and defines Ports/Interfaces (Dependency Inversion Principle).",
    },
    allowed: {
      bn: "শুধু Domain Layer (ভেতরের দিকে পয়েন্ট করে)",
      en: "Domain Layer only (dependencies point inward)",
    },
    forbidden: {
      bn: "সরাসরি DbContext, Controller, বা বাহ্যিক SDK ইমপ্লিমেন্টেশন",
      en: "Concrete DbContext, Controllers, or vendor SDKs",
    },
    examples: "PlaceOrderHandler, IOrderRepository, IPaymentGateway",
    colorClass: "border-sky-500 bg-sky-500/15 text-sky-900 dark:text-sky-100",
  },
  infrastructure: {
    key: "infrastructure",
    title: "Infrastructure & Web Adapters",
    subtitle: {
      bn: "বাইরের জগতের প্লাগইন: ASP.NET Controllers, EF Core, Postgres, Stripe, Email।",
      en: "Replaceable outer adapters: ASP.NET Controllers, EF Core, Postgres, Stripe, Email.",
    },
    allowed: {
      bn: "Application ও Domain-এর Interface ইমপ্লিমেন্ট করতে পারে",
      en: "Implements Application interfaces & maps DTOs",
    },
    forbidden: {
      bn: "মূল বিজনেস রুল এখানে লেখা যাবে না!",
      en: "Core business invariants leaking into Controllers/SQL",
    },
    examples: "OrdersController, EfOrderRepo, StripePaymentAdapter",
    colorClass: "border-violet-500 bg-violet-500/15 text-violet-900 dark:text-violet-100",
  },
};

export function ArchitectureLayersViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<ArchMode>("clean");
  const [selectedLayer, setSelectedLayer] = useState<LayerKey>("domain");
  const [showContexts, setShowContexts] = useState(true);

  const layer = CLEAN_LAYERS[selectedLayer];

  return (
    <div className="space-y-4">
      {/* Top Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode("mud")}
            className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
              mode === "mud" ? "bg-rose-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "Big Ball of Mud (Coupled)" : "Big Ball of Mud (Coupled)"}
          </button>
          <button
            type="button"
            onClick={() => setMode("clean")}
            className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
              mode === "clean" ? "bg-emerald-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "Clean / DDD Architecture" : "Clean / DDD Architecture"}
          </button>
        </div>

        {mode === "clean" && (
          <button
            type="button"
            onClick={() => setShowContexts((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
              showContexts
                ? "border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
            }`}
          >
            <Boxes className="h-3.5 w-3.5" />
            {lang === "bn" ? "Bounded Context দেখাও" : "Bounded Contexts"}
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {mode === "mud" ? (
          <motion.div
            key="mud"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-3 rounded-2xl border-2 border-rose-500/50 bg-rose-500/5 p-4"
          >
            <svg
              viewBox="0 0 520 210"
              className="mx-auto w-full max-w-[540px]"
              role="img"
              aria-label="Tightly coupled Big Ball of Mud architecture diagram"
            >
              {/* Chaotic bi-directional dependency arrows */}
              <g stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 3" opacity="0.85">
                <line x1="120" y1="50" x2="260" y2="105" />
                <line x1="120" y1="50" x2="400" y2="50" />
                <line x1="120" y1="50" x2="120" y2="160" />
                <line x1="120" y1="160" x2="400" y2="160" />
                <line x1="120" y1="160" x2="260" y2="105" />
                <line x1="400" y1="50" x2="260" y2="105" />
                <line x1="400" y1="50" x2="400" y2="160" />
                <line x1="400" y1="160" x2="260" y2="105" />
              </g>

              {[
                { x: 40, y: 26, w: 150, h: 46, label: "OrderController", sub: "Raw SQL + Email!" },
                { x: 330, y: 26, w: 150, h: 46, label: "SQL DbContext", sub: "Shared Everywhere" },
                { x: 180, y: 83, w: 160, h: 46, label: "Fat Service (3k lines)", sub: "Knows HTTP + Stripe" },
                { x: 40, y: 138, w: 150, h: 46, label: "Stripe / Email SDK", sub: "Leaks into Domain" },
                { x: 330, y: 138, w: 150, h: 46, label: "Billing Tables", sub: "Direct cross-JOINs" },
              ].map((b) => (
                <g key={b.label}>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx="10"
                    fill="var(--surface)"
                    stroke="#f43f5e"
                    strokeWidth="2"
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + 20}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fill="var(--text)"
                  >
                    {b.label}
                  </text>
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + 35}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#e11d48"
                    fontWeight="600"
                  >
                    {b.sub}
                  </text>
                </g>
              ))}
            </svg>

            <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-[var(--surface)] px-3.5 py-2.5 text-xs text-rose-800 dark:text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
              <p className="leading-relaxed">
                {lang === "bn"
                  ? "সমস্যা: সব কম্পোনেন্ট একে অপরকে সরাসরি ডাকে! একটা SQL কলাম বা Stripe API বদলালে পুরো অ্যাপের ৫টা ফাইল ভেঙে যায়, আর ইউনিট টেস্ট লেখা প্রায় অসম্ভব।"
                  : "Every module depends directly on every other module. Changing one SQL column or payment SDK ripples across the entire codebase, making unit tests painful."}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="clean"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* Interactive Layered Stack with inward dependency arrows */}
            <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/5 p-4 space-y-2">
              <div className="text-center text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                {lang === "bn"
                  ? "Dependency Rule: সব তীর চিহ্ন ভেতরের দিকে (Domain-এর দিকে) নির্দেশ করে — ক্লিক করে দেখো!"
                  : "Dependency Rule: all arrows point INWARD toward the Domain — click a layer!"}
              </div>

              {/* Infrastructure */}
              <button
                type="button"
                onClick={() => setSelectedLayer("infrastructure")}
                className={`w-full rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${
                  selectedLayer === "infrastructure"
                    ? "border-violet-500 bg-violet-500/15 ring-2 ring-violet-400/40"
                    : "border-violet-500/40 bg-[var(--surface)] hover:border-violet-500"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-violet-700 dark:text-violet-300">
                    3. Infrastructure &amp; Web Adapters (Outer)
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    ASP.NET • EF Core • SQL • Stripe
                  </span>
                </div>
              </button>

              <div className="flex justify-center">
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[10px] font-bold text-violet-600 dark:text-violet-400 border border-[var(--border)]">
                  <ArrowDown className="h-3 w-3" /> depends on (implements interfaces)
                </span>
              </div>

              {/* Application */}
              <button
                type="button"
                onClick={() => setSelectedLayer("application")}
                className={`w-full rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${
                  selectedLayer === "application"
                    ? "border-sky-500 bg-sky-500/15 ring-2 ring-sky-400/40"
                    : "border-sky-500/40 bg-[var(--surface)] hover:border-sky-500"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-sky-700 dark:text-sky-300">
                    2. Application Layer (Use Cases &amp; Ports)
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    PlaceOrderHandler • IOrderRepository
                  </span>
                </div>
              </button>

              <div className="flex justify-center">
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[10px] font-bold text-sky-600 dark:text-sky-400 border border-[var(--border)]">
                  <ArrowDown className="h-3 w-3" /> depends on (pure rules)
                </span>
              </div>

              {/* Domain */}
              <button
                type="button"
                onClick={() => setSelectedLayer("domain")}
                className={`w-full rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                  selectedLayer === "domain"
                    ? "border-emerald-500 bg-emerald-500/20 ring-2 ring-emerald-400/40"
                    : "border-emerald-500/50 bg-[var(--surface)] hover:border-emerald-500"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    1. Domain Layer (Isolated Core — 0 External Deps!)
                  </span>
                  <span className="font-mono-code text-[10px] text-emerald-700 dark:text-emerald-300">
                    Order • Money • Invariants
                  </span>
                </div>
              </button>
            </div>

            {/* Layer Detail Inspector */}
            <motion.div
              key={selectedLayer}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${layer.colorClass}`}
            >
              <div className="font-extrabold">{layer.title}</div>
              <p className="leading-relaxed opacity-90">{layer.subtitle[lang]}</p>
              <div className="grid gap-1.5 pt-1 sm:grid-cols-2 text-[11px]">
                <div className="rounded-lg bg-[var(--surface)]/80 px-2.5 py-1.5 text-[var(--text)]">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ✓ {lang === "bn" ? "অনুমোদিত: " : "Allowed: "}
                  </span>
                  {layer.allowed[lang]}
                </div>
                <div className="rounded-lg bg-[var(--surface)]/80 px-2.5 py-1.5 text-[var(--text)]">
                  <span className="font-bold text-rose-600 dark:text-rose-400">
                    ✕ {lang === "bn" ? "নিষিদ্ধ: " : "Forbidden: "}
                  </span>
                  {layer.forbidden[lang]}
                </div>
              </div>
              <div className="pt-0.5 font-mono-code text-[10px] opacity-85">
                Examples: {layer.examples}
              </div>
            </motion.div>

            {/* DDD Bounded Contexts */}
            {showContexts && (
              <div className="rounded-2xl border border-dashed border-indigo-500/60 bg-indigo-500/5 p-3.5 space-y-2.5">
                <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                  {lang === "bn"
                    ? "DDD Bounded Contexts (প্রতিটি কনটেক্সটের নিজস্ব ভাষা ও মডেল)"
                    : "DDD Bounded Contexts (isolated models connected via events/APIs)"}
                </div>
                <div className="grid gap-2 sm:grid-cols-3 text-xs">
                  {[
                    {
                      name: "Ordering Context",
                      model: "Order, Cart, LineItem",
                      comm: "Emits OrderPlacedEvent",
                    },
                    {
                      name: "Billing Context",
                      model: "Invoice, Payment, Ledger",
                      comm: "Listens → charges card",
                    },
                    {
                      name: "Identity Context",
                      model: "User, Role, Token",
                      comm: "Provides JWT claims",
                    },
                  ].map((ctx) => (
                    <div
                      key={ctx.name}
                      className="rounded-xl border border-dashed border-indigo-500/50 bg-[var(--surface)] p-2.5"
                    >
                      <div className="font-bold text-indigo-700 dark:text-indigo-300">
                        {ctx.name}
                      </div>
                      <div className="mt-1 font-mono-code text-[10px] text-[var(--text)]">
                        {ctx.model}
                      </div>
                      <div className="mt-1 text-[10px] text-[var(--text-muted)]">
                        {ctx.comm}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
