"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Send,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

interface ServicePackage {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: { bn: string; en: string };
  summary: { bn: string; en: string };
  stack: string[];
  deliverables: { bn: string[]; en: string[] };
}

const SERVICES: ServicePackage[] = [
  {
    id: "custom-saas",
    icon: Code2,
    title: {
      bn: "কাস্টম SaaS ও ফুল-স্ট্যাক ডেভেলপমেন্ট",
      en: "Custom SaaS & Full-Stack Development",
    },
    summary: {
      bn: "প্রোডাকশন-গ্রেড ওয়েব অ্যাপ্লিকেশন, API এবং এন্টারপ্রাইজ ড্যাশবোর্ড — শুরু থেকে ডেপ্লয়মেন্ট পর্যন্ত।",
      en: "Production-grade web apps, APIs, and enterprise dashboards from architecture to deployment.",
    },
    stack: [".NET Core", "Angular", "Next.js", "PostgreSQL", "Docker"],
    deliverables: {
      bn: ["Modular Monolith / Vertical Slice আর্কিটেকচার", "CI/CD ও ক্লাউড ডেপ্লয়মেন্ট", "কমপ্লিট সোর্স কোড ও ডকুমেন্টেশন"],
      en: ["Modular Monolith / Vertical Slice architecture", "CI/CD & cloud deployment", "Full source code & documentation"],
    },
  },
  {
    id: "architecture-audit",
    icon: Layers,
    title: {
      bn: "সিস্টেম আর্কিটেকচার ও কোড অডিট",
      en: "System Architecture & Code Audit",
    },
    summary: {
      bn: "স্লো অ্যাপ্লিকেশন, ডাটাবেস বটলনেক, N+1 কোয়েরি এবং সিকিউরিটি দুর্বলতা শনাক্ত ও সমাধান।",
      en: "Diagnose and resolve slow endpoints, database bottlenecks, N+1 queries, and security flaws.",
    },
    stack: ["System Design", "SQL Tuning", "Caching", "OWASP"],
    deliverables: {
      bn: ["লিখিত ADR ও অডিট রিপোর্ট", "প্রায়োরিটি-ভিত্তিক রিফ্যাক্টরিং প্ল্যান", "লাইভ টিম ওয়াকথ্রু সেশন"],
      en: ["Written ADR & audit report", "Prioritized refactoring roadmap", "Live engineering team walkthrough"],
    },
  },
  {
    id: "modernization",
    icon: Cpu,
    title: {
      bn: "লিগ্যাসি মাইগ্রেশন ও মডার্নাইজেশন",
      en: "Legacy Migration & Modernization",
    },
    summary: {
      bn: "পুরোনো মনোলিথ বা আউটডেটেড ফ্রেমওয়ার্ককে জিরো-ডাউনটাইমে আধুনিক ক্লাউড স্ট্যাকে রূপান্তর।",
      en: "Migrate legacy monoliths to modern cloud-native stacks with safe rollout strategies.",
    },
    stack: ["C# / .NET 9+", "Kubernetes", "Redis", "OpenTelemetry"],
    deliverables: {
      bn: ["ফেজড মাইগ্রেশন ব্লুপ্রিন্ট", "ফিচার ফ্ল্যাগ ও রোলব্যাক স্ট্র্যাটেজি", "পারফরম্যান্স বেঞ্চমার্কিং"],
      en: ["Phased migration blueprint", "Feature flags & rollback strategy", "Performance benchmarking"],
    },
  },
  {
    id: "advisory",
    icon: Wrench,
    title: {
      bn: "ডেডিকেটেড ইঞ্জিনিয়ারিং রিটেইনার",
      en: "Dedicated Engineering Retainer",
    },
    summary: {
      bn: "স্টার্টআপ বা টিমের জন্য সিনিয়র আর্কিটেকচার গাইডেন্স, কোড রিভিউ এবং ফিচার ডেলিভারি সাপোর্ট।",
      en: "Ongoing senior technical leadership, code reviews, and feature delivery for growing teams.",
    },
    stack: ["Tech Lead", "Code Review", "Sprint Delivery", "Mentoring"],
    deliverables: {
      bn: ["সাপ্তাহিক আর্কিটেকচার ও PR রিভিউ", "কোর ফিচার ইমপ্লিমেন্টেশন", "টিম আপস্কিলিং ও ডকুমেন্টেশন"],
      en: ["Weekly architecture & PR reviews", "Core feature implementation", "Team upskilling & playbooks"],
    },
  },
];

export function ServicesClient() {
  const { lang } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceType, setServiceType] = useState("custom-saas");
  const [budget, setBudget] = useState("$1k – $5k");
  const [timeline, setTimeline] = useState("1 – 2 months");
  const [brief, setBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [requestId, setRequestId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/services/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name.trim(),
          email: email.trim(),
          company: company.trim(),
          serviceType,
          budget,
          timeline: timeline.trim(),
          projectBrief: brief.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || (lang === "bn" ? "রিকোয়েস্ট পাঠানো যায়নি।" : "Could not submit request."));
        setSubmitting(false);
        return;
      }
      setRequestId(data?.request?.id ?? null);
      setSubmitted(true);
    } catch {
      setErrorMsg(lang === "bn" ? "নেটওয়ার্ক এরর হয়েছে। আবার চেষ্টা করুন।" : "Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[#0b2a1e] via-[#0f3d28] to-[var(--brand-deep)] p-8 text-white sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono-code text-xs font-bold uppercase tracking-wide text-[#c8f7d0]">
          <ShieldCheck className="h-3.5 w-3.5" />
          KarmoLabs Studio · karmolabs.com
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          {lang === "bn"
            ? "আপনার ব্যবসার জন্য প্রোডাকশন-গ্রেড সফটওয়্যার ও আর্কিটেকচার সলিউশন"
            : "Production-Grade Software & Architecture Solutions"}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
          {lang === "bn"
            ? "আমরা যে ইন্ডাস্ট্রি স্ট্যান্ডার্ডে KarmoLabs Academy-তে ইঞ্জিনিয়ার তৈরি করি, ঠিক সেই মানের সফটওয়্যারই ক্লায়েন্টদের জন্য ডিজাইন ও ডেলিভার করি।"
            : "We build and audit software with the exact same engineering standards we teach at KarmoLabs Academy."}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#project-request"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0b2a1e] transition hover:bg-[#c8f7d0]"
          >
            {lang === "bn" ? "প্রজেক্ট সাবমিট করুন" : "Submit a Project"}
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
          >
            <BookOpen className="h-4 w-4" />
            {lang === "bn" ? "একাডেমি দেখুন" : "Explore Academy"}
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-[var(--text)]">
            {lang === "bn" ? "আমাদের সার্ভিসসমূহ" : "Engineering Services"}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {lang === "bn"
              ? "ছোট MVP থেকে এন্টারপ্রাইজ আর্কিটেকচার — প্রতিটি কাজে পরিষ্কার ডকুমেন্টেশন ও কোড কোয়ালিটি নিশ্চিত।"
              : "From focused MVPs to enterprise architecture — clear documentation and maintainable code."}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition hover:border-[var(--brand)]"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand)]/12 text-[var(--brand)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text)]">{svc.title[lang]}</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {svc.summary[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {svc.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-1.5 pt-2 text-xs text-[var(--text-muted)]">
                    {svc.deliverables[lang].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setServiceType(svc.id);
                      document.getElementById("project-request")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand)] hover:underline cursor-pointer"
                  >
                    {lang === "bn" ? "এই সার্ভিসের জন্য অনুরোধ করুন" : "Request this service"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3-Pillar Ecosystem */}
      <section className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-6 md:grid-cols-3">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--brand)]">
            <BookOpen className="h-4 w-4" /> 1. Academy
          </p>
          <p className="text-sm font-bold text-[var(--text)]">
            {lang === "bn" ? "স্ট্রাকচার্ড ইঞ্জিনিয়ারিং শিক্ষা" : "Structured Engineering Curriculum"}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "L0–L9 ল্যাডারে সিস্টেমস, ব্যাকএন্ড, ডাটাবেস ও সিস্টেম ডিজাইন।"
              : "From fundamentals to Staff-level architecture in Bengali & English."}
          </p>
        </div>
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--brand)]">
            <Wrench className="h-4 w-4" /> 2. Studio
          </p>
          <p className="text-sm font-bold text-[var(--text)]">
            {lang === "bn" ? "রিয়েল ক্লায়েন্ট সলিউশন" : "Real Client Delivery"}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "কাস্টম সফটওয়্যার, পারফরম্যান্স অডিট এবং আর্কিটেকচার কনসাল্টিং।"
              : "Custom software, performance audits, and architecture consulting."}
          </p>
        </div>
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--brand)]">
            <Users className="h-4 w-4" /> 3. Mentorship
          </p>
          <p className="text-sm font-bold text-[var(--text)]">
            {lang === "bn" ? "ভেরিফায়েড ট্যালেন্ট লুপ" : "Verified Talent Loop"}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "১:১ মেন্টরশিপ ও টপ গ্র্যাজুয়েটদের জন্য রিয়েল প্রজেক্টে কাজের সুযোগ।"
              : "1:1 mentorship and live project opportunities for top certified learners."}
          </p>
        </div>
      </section>

      {/* Project Submission Form */}
      <section
        id="project-request"
        className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-[var(--text)]">
            {lang === "bn" ? "প্রজেক্ট বা সার্ভিস রিকোয়েস্ট পাঠান" : "Submit a Project Request"}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {lang === "bn"
              ? "আপনার কাজের সংক্ষিপ্ত বিবরণ দিন — আমরা ২৪–৪৮ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করব।"
              : "Share your project goals, stack, and timeline — we typically respond within 24–48 hours."}
          </p>
        </div>

        {submitted ? (
          <div className="space-y-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
            <h3 className="text-lg font-bold text-[var(--text)]">
              {lang === "bn" ? "আপনার রিকোয়েস্ট রিসিভ হয়েছে!" : "Request Received!"}
            </h3>
            <p className="mx-auto max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
              {lang === "bn"
                ? `ধন্যবাদ, ${name}! আপনার (${serviceType}) প্রজেক্ট ব্রিফটি সংরক্ষিত হয়েছে${requestId ? ` (Ref: ${requestId})` : ""}। খুব শীঘ্রই ${email} ঠিকানায় উত্তর দেওয়া হবে।`
                : `Thank you, ${name}! Your ${serviceType} inquiry has been saved${requestId ? ` (Ref: ${requestId})` : ""}. We will reply to ${email} shortly.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setBrief("");
              }}
              className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
            >
              {lang === "bn" ? "আরেকটি রিকোয়েস্ট পাঠান" : "Send another request"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-[var(--text-muted)]">
                  {lang === "bn" ? "আপনার নাম *" : "Your Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "bn" ? "যেমন: রাশেদ ইসলাম" : "e.g., Rashed Islam"}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[var(--text-muted)]">
                  {lang === "bn" ? "ইমেইল *" : "Email *"}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="text-xs font-bold text-[var(--text-muted)]">
                  {lang === "bn" ? "কোম্পানি / প্রজেক্ট" : "Company / Org"}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[var(--text-muted)]">
                  {lang === "bn" ? "সার্ভিস টাইপ" : "Service Type"}
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]"
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.title[lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-[var(--text-muted)]">
                  {lang === "bn" ? "আনুমানিক বাজেট" : "Estimated Budget"}
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]"
                >
                  <option value="< $1k">&lt; $1,000 (Audit / Small Task)</option>
                  <option value="$1k – $5k">$1,000 – $5,000</option>
                  <option value="$5k – $15k">$5,000 – $15,000</option>
                  <option value="$15k+">$15,000+ (Enterprise)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[var(--text-muted)]">
                {lang === "bn" ? "টাইমলাইন" : "Target Timeline"}
              </label>
              <input
                type="text"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                placeholder="e.g., 1 – 2 months"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[var(--text-muted)]">
                {lang === "bn" ? "প্রজেক্টের বিবরণ *" : "Project Brief *"}
              </label>
              <textarea
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "আপনি কী বানাতে বা সমাধান করতে চান, পছন্দের টেক স্ট্যাক ও মূল লক্ষ্য লিখুন..."
                    : "Describe what you want to build or fix, preferred stack, and key goals..."
                }
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]"
              />
            </div>

            {errorMsg && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-500">
                {errorMsg}
              </p>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] px-6 py-2.5 text-sm font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting
                  ? lang === "bn"
                    ? "পাঠানো হচ্ছে..."
                    : "Submitting..."
                  : lang === "bn"
                    ? "রিকোয়েস্ট পাঠান"
                    : "Send Request"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
