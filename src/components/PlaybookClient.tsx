"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GitPullRequest,
  Layers,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const PLAYBOOK_SECTIONS = [
  {
    id: "architecture",
    icon: Layers,
    title: {
      bn: "১. আর্কিটেকচার স্ট্যান্ডার্ড (Modular Monolith & VSA)",
      en: "1. Architecture Standard (Modular Monolith & VSA)",
    },
    intro: {
      bn: "প্রথমে অকারণ Microservices নয় — পরিষ্কার বাউন্ডারিসহ Modular Monolith ও Vertical Slice Architecture দিয়ে শুরু করুন।",
      en: "Avoid premature microservices. Start with a well-bounded Modular Monolith and Vertical Slice Architecture.",
    },
    rules: {
      bn: [
        "প্রতিটি ফিচার নিজের ফোল্ডারে রাখুন (Endpoint + Handler + Validator + DTO + Tests)।",
        "মডিউলগুলোর মধ্যে সরাসরি DB টেবিল জয়েন করবেন না — শুধুমাত্র পাবলিক Contract/Interface দিয়ে কথা বলবেন।",
        "যেকোনো বড় আর্কিটেকচার সিদ্ধান্তের জন্য ১-পৃষ্ঠার ADR (Architecture Decision Record) লিখুন।",
        "প্রকৃত স্কেলিং বা টিম-আইসোলেশনের প্রমাণ ছাড়া আলাদা সার্ভিসে ভাগ করবেন না।",
      ],
      en: [
        "Co-locate each feature (Endpoint + Handler + Validator + DTO + Tests) in one slice.",
        "Never join tables across module boundaries — communicate via explicit contracts/events.",
        "Write a concise 1-page ADR before introducing new databases, queues, or frameworks.",
        "Extract services only when real scaling or team-autonomy pressure justifies the overhead.",
      ],
    },
  },
  {
    id: "code-review",
    icon: GitPullRequest,
    title: {
      bn: "২. Git ও PR রিভিউ চেকলিস্ট",
      en: "2. Git & PR Review Checklist",
    },
    intro: {
      bn: "ছোট, রিভিউ-যোগ্য Pull Request এবং ধারাবাহিক কমিট মেসেজ দীর্ঘমেয়াদে টিমের গতি বাড়ায়।",
      en: "Small, reviewable pull requests and clear commit history keep engineering velocity high.",
    },
    rules: {
      bn: [
        "প্রতিটি PR একটি নির্দিষ্ট লক্ষ্য পূরণ করবে (সম্ভব হলে ৩০০–৪০০ লাইনের নিচে)।",
        "PR ডেসক্রিপশনে অবশ্যই লিখুন: কী পরিবর্তন হলো, কেন হলো, এবং কীভাবে টেস্ট করা হয়েছে।",
        "বড় রিফ্যাক্টর ও ফিচার কোড কখনো একই PR-এ মেশাবেন না।",
        "রিভিউতে ব্যক্তিকে নয়, কোড ও ট্রেড-অফকে কেন্দ্র করে গঠনমূলক মতামত দিন।",
      ],
      en: [
        "Keep every PR focused on one coherent change (ideally under 300–400 changed lines).",
        "Include context in PR descriptions: What changed, Why, and How it was verified.",
        "Never mix unrelated formatting/refactors with functional behavior changes.",
        "Critique code and trade-offs constructively, never the author.",
      ],
    },
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: {
      bn: "৩. সিকিউরিটি ও প্রোডাকশন রেডিনেস",
      en: "3. Security & Production Readiness",
    },
    intro: {
      bn: "প্রোডাকশনে কোড যাওয়ার আগে ন্যূনতম এই চেকগুলো ছাড়া কোনো ফিচার লঞ্চ করবেন না।",
      en: "No feature ships to production without passing these baseline engineering checks.",
    },
    rules: {
      bn: [
        "কোনো সিক্রেট, API key বা পাসওয়ার্ড কখনো Git-এ কমিট করবেন না।",
        "সব ইনপুট সার্ভারে ভ্যালিডেট করুন; UI ভ্যালিডেশন কখনো সিকিউরিটি বাউন্ডারি নয়।",
        "ডাটাবেস টেবিলে সর্বনিম্ন প্রিভিলেজ (RLS/RBAC) এবং ইনডেক্সিং নিশ্চিত করুন।",
        "পেমেন্ট বা গুরুত্বপূর্ণ write অপারেশনে Idempotency key ও স্ট্রাকচার্ড লগিং ব্যবহার করুন।",
      ],
      en: [
        "Never commit secrets, API keys, or credentials to source control.",
        "Validate and authorize every request server-side; client checks are UX only.",
        "Enforce least-privilege DB access (RLS/RBAC) and index all hot query paths.",
        "Use idempotency keys, timeouts, and structured logging on critical write paths.",
      ],
    },
  },
  {
    id: "reliability",
    icon: Terminal,
    title: {
      bn: "৪. ডিবাগিং ও অপারেশনাল ডিসিপ্লিন",
      en: "4. Debugging & Operational Discipline",
    },
    intro: {
      bn: "আন্দাজে ফিক্স নয় — আগে লগ, মেট্রিক ও প্রমাণ দেখে মূল কারণ (Root Cause) বের করুন।",
      en: "Diagnose first with logs, metrics, and traces before applying any production fix.",
    },
    rules: {
      bn: [
        "যে কোনো আউটেজের পর দোষারোপমুক্ত (blameless) পোস্টমর্টেম লিখুন।",
        "সব এক্সটার্নাল HTTP/DB কলে সুনির্দিষ্ট Timeout এবং Backoff + Jitter সহ Retry দিন।",
        "N+1 কোয়েরি, মেমরি লিক এবং আনবাউন্ডেড লুপ কোড রিভিউতেই আটকে দিন।",
        "নতুন ফিচার ডেপ্লয়ে Feature Flag বা নিরাপদ রোলব্যাক প্ল্যান রাখুন।",
      ],
      en: [
        "Run blameless postmortems after every significant incident with concrete action items.",
        "Set explicit timeouts and jittered exponential backoff on all external calls.",
        "Catch N+1 queries, unbounded allocations, and missing cancellation tokens in review.",
        "Ship risky changes behind feature flags with a tested rollback path.",
      ],
    },
  },
];

export function PlaybookClient() {
  const { lang } = useApp();

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)]/12 px-3 py-1 font-mono-code text-xs font-bold uppercase tracking-wide text-[var(--brand)]">
          <BookOpen className="h-3.5 w-3.5" />
          KarmoLabs Open Playbook
        </span>
        <h1 className="text-3xl font-extrabold leading-tight text-[var(--text)] sm:text-4xl">
          {lang === "bn"
            ? "আমাদের ইঞ্জিনিয়ারিং স্ট্যান্ডার্ড ও প্লেবুক"
            : "The KarmoLabs Engineering Playbook"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {lang === "bn"
            ? "ChatGPT একেক সময় একেক উত্তর দেয় — কিন্তু আসল টিমগুলো একটি কনসিস্টেন্ট স্ট্যান্ডার্ডে চলে। KarmoLabs Academy-তে আমরা যা শেখাই এবং KarmoLabs Studio-তে আমরা যেভাবে সফটওয়্যার বানাই, তার উন্মুক্ত নিয়মাবলি এখানে।"
            : "Unlike ad-hoc AI answers, real engineering teams operate on consistent standards. These are the open rules we teach in KarmoLabs Academy and practice in KarmoLabs Studio."}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {lang === "bn" ? "একাডেমি দেখুন" : "Browse Academy"}
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-xs font-bold text-[var(--text)] hover:border-[var(--brand)]"
          >
            <Wrench className="h-3.5 w-3.5 text-[var(--brand)]" />
            {lang === "bn" ? "স্টুডিও সার্ভিসেস" : "Studio Services"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Standards Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {PLAYBOOK_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <section
              key={sec.id}
              id={sec.id}
              className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand)]/12 text-[var(--brand)]">
                <Icon className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[var(--text)]">{sec.title[lang]}</h2>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {sec.intro[lang]}
                </p>
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text)]">
                {sec.rules[lang].map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
