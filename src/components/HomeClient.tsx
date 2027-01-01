"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  FolderGit2,
  LayoutDashboard,
  Network,
  Play,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { HomeViewData } from "@/lib/home-view";
import type { SiteConfigResponse } from "@/types/cms";
import type { CourseGroup, SkillTier } from "@/types/content";
import { CourseBrandIcon } from "./CourseBrandIcon";

interface HeroSlide {
  id: string;
  badge: { bn: string; en: string };
  title: { bn: string; en: string };
  subtitle: { bn: string; en: string };
  primaryHref: string;
  primaryLabel: { bn: string; en: string };
  secondaryHref: string;
  secondaryLabel: { bn: string; en: string };
  gradient: string;
  accentText: string;
  highlights: { label: string; href: string }[];
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "engineering",
    badge: { bn: "নতুন — ২০-মিনিটের প্রজেক্ট", en: "NEW — 20-Min Micro-Builds" },
    title: {
      bn: "সহজ ভাষায় শেখো আসল কম্পিউটার সায়েন্স ও সিস্টেমস",
      en: "Master Real Computer Science & Systems Engineering",
    },
    subtitle: {
      bn: "C, Rust, Backend (Python · Go · Node.js), PostgreSQL, DevOps & Kubernetes — প্রতিটি টপিকে ভিজ্যুয়ালাইজার, কোড ও প্র্যাকটিস ল্যাব।",
      en: "C, Rust, Polyglot Backend, PostgreSQL 18/19, DevOps & Kubernetes — with interactive visualizers, quizzes & coding labs.",
    },
    primaryHref: "/projects?view=micro",
    primaryLabel: { bn: "২০-মিনিটের প্রজেক্ট বানাও", en: "Start a 20-Min Micro-Build" },
    secondaryHref: "/courses",
    secondaryLabel: { bn: "কোর্স লাইব্রেরি দেখো", en: "Browse Tutorials" },
    gradient: "from-[#0b2a1e] via-[#0f3d28] to-[var(--brand-deep)]",
    accentText: "text-[#c8f7d0]",
    highlights: [
      { label: "C & Pointers", href: "/courses/c" },
      { label: "Rust Ownership", href: "/courses/rust" },
      { label: "Backend Core", href: "/courses/backend-engineering-polyglot" },
      { label: "K8s & GitOps", href: "/courses/devops-cloud-kubernetes" },
    ],
  },
  {
    id: "backend",
    badge: { bn: "নতুন — WAVE 1 & 2 লাইভ", en: "NEW — WAVE 1 & 2 LIVE" },
    title: {
      bn: "Polyglot Backend, DevOps ও PostgreSQL DBA ট্র্যাক",
      en: "Polyglot Backend, DevOps & PostgreSQL DBA Tracks",
    },
    subtitle: {
      bn: "REST/gRPC/GraphQL, OAuth 2.0/OIDC, Redis Stampede Defense, OpenTelemetry, Gateway API, ArgoCD ও EXPLAIN ANALYZE।",
      en: "REST/gRPC/GraphQL, OAuth 2.0/OIDC, Redis Stampede Defense, OpenTelemetry, Gateway API, ArgoCD & EXPLAIN ANALYZE.",
    },
    primaryHref: "/courses/backend-engineering-polyglot",
    primaryLabel: { bn: "ব্যাকএন্ড শুরু করো", en: "Start Backend Track" },
    secondaryHref: "/courses/postgresql-internals-dba",
    secondaryLabel: { bn: "PostgreSQL ইন্টারনালস", en: "PostgreSQL Internals" },
    gradient: "from-[#0f1b2d] via-[#173154] to-[#0b4f6c]",
    accentText: "text-[#9be7ff]",
    highlights: [
      { label: "Python · Go · Node", href: "/courses/backend-engineering-polyglot" },
      { label: "Docker BuildKit", href: "/lessons/devops-docker-buildkit-supply-chain" },
      { label: "Autovacuum & PITR", href: "/lessons/pg-autovacuum-bloat-xid-mxid" },
      { label: "SRE & SLOs", href: "/lessons/devops-sre-reliability-incidents" },
    ],
  },
  {
    id: "career",
    badge: { bn: "L0 → FELLOW রোডম্যাপ", en: "ZERO → FELLOW LADDER" },
    title: {
      bn: "ক্যারিয়ার রোল ধরে প্রজেক্ট বানিয়ে ইন্টারভিউ রেডি হও",
      en: "Follow Guided Career Roles & Ship Real Projects",
    },
    subtitle: {
      bn: "প্রতিটি রোলে ৭-ধাপের স্কিল রুব্রিক, গাইডেড মাইলস্টোন প্রজেক্ট ও হাতে-কলমে কোডিং এক্সারসাইজ।",
      en: "7-level skill rubrics, guided portfolio milestones, and hands-on coding exercises for every engineering role.",
    },
    primaryHref: "/roles",
    primaryLabel: { bn: "সব ক্যারিয়ার রোল", en: "Browse Career Roles" },
    secondaryHref: "/projects",
    secondaryLabel: { bn: "প্রজেক্ট ল্যাব", en: "Guided Projects" },
    gradient: "from-[#1b1a3e] via-[#262457] to-[#312e81]",
    accentText: "text-[#ffd875]",
    highlights: [
      { label: "Backend Engineer", href: "/roles" },
      { label: "DevOps / SRE", href: "/roles" },
      { label: "Systems Engineer", href: "/roles" },
      { label: "Security & AI", href: "/roles" },
    ],
  },
];

const FEATURED_TRACK_SLUGS = [
  "backend-engineering-polyglot",
  "devops-cloud-kubernetes",
  "postgresql-internals-dba",
  "c",
  "rust",
  "csharp-dotnet",
];

type PlaygroundKey = "c" | "rust" | "python" | "sql";

const PLAYGROUND_SAMPLES: Record<
  PlaygroundKey,
  {
    label: string;
    file: string;
    lessonHref: string;
    btnCls: string;
    lines: { text: string; cls: string }[][];
  }
> = {
  c: {
    label: "C",
    file: "buffer.c",
    lessonHref: "/lessons/c-setup-gcc-hello-world",
    btnCls:
      "bg-[#e8f5e9] text-[#2d4a2d] border-[#c8e6c9] hover:bg-[#d7eed9] dark:bg-[#1a2f1d] dark:text-[#b7e8bd] dark:border-[#2e5233]",
    lines: [
      [
        { text: "#include ", cls: "text-[#cc99cc]" },
        { text: "<stdio.h>", cls: "text-[#99cc99]" },
      ],
      [
        { text: "#include ", cls: "text-[#cc99cc]" },
        { text: "<stdlib.h>", cls: "text-[#99cc99]" },
      ],
      [],
      [
        { text: "int ", cls: "text-[#cc99cc]" },
        { text: "main", cls: "text-[#f2c68a]" },
        { text: "() {", cls: "text-slate-200" },
      ],
      [
        { text: "    int ", cls: "text-[#cc99cc]" },
        { text: "*buf = ", cls: "text-slate-200" },
        { text: "malloc", cls: "text-[#f2c68a]" },
        { text: "(", cls: "text-slate-200" },
        { text: "4", cls: "text-[#f08d49]" },
        { text: " * ", cls: "text-slate-300" },
        { text: "sizeof", cls: "text-[#cc99cc]" },
        { text: "(int));", cls: "text-slate-200" },
      ],
      [
        { text: "    buf[", cls: "text-slate-200" },
        { text: "0", cls: "text-[#f08d49]" },
        { text: "] = ", cls: "text-slate-300" },
        { text: "42", cls: "text-[#f08d49]" },
        { text: ";", cls: "text-slate-200" },
      ],
      [
        { text: "    printf", cls: "text-[#f2c68a]" },
        { text: "(", cls: "text-slate-200" },
        { text: "\"val=%d\\n\"", cls: "text-[#99cc99]" },
        { text: ", buf[0]);", cls: "text-slate-200" },
      ],
      [
        { text: "    free", cls: "text-[#f2c68a]" },
        { text: "(buf); ", cls: "text-slate-200" },
        { text: "// zero leaks", cls: "text-[#7a8a7a] italic" },
      ],
      [
        { text: "    return ", cls: "text-[#cc99cc]" },
        { text: "0", cls: "text-[#f08d49]" },
        { text: ";", cls: "text-slate-200" },
      ],
      [{ text: "}", cls: "text-slate-200" }],
    ],
  },
  rust: {
    label: "Rust",
    file: "ownership.rs",
    lessonHref: "/lessons/rust-setup-cargo-hello",
    btnCls:
      "bg-[#fff8e1] text-[#4a4a20] border-[#ffecb3] hover:bg-[#ffefc2] dark:bg-[#2d2718] dark:text-[#ffe082] dark:border-[#4d4224]",
    lines: [
      [
        { text: "fn ", cls: "text-[#cc99cc]" },
        { text: "main", cls: "text-[#f2c68a]" },
        { text: "() {", cls: "text-slate-200" },
      ],
      [
        { text: "    let ", cls: "text-[#cc99cc]" },
        { text: "name = ", cls: "text-slate-200" },
        { text: "String::from", cls: "text-[#67cdcc]" },
        { text: "(", cls: "text-slate-200" },
        { text: "\"LearnCS\"", cls: "text-[#99cc99]" },
        { text: ");", cls: "text-slate-200" },
      ],
      [
        { text: "    let ", cls: "text-[#cc99cc]" },
        { text: "moved = name; ", cls: "text-slate-200" },
        { text: "// ownership moved", cls: "text-[#7a8a7a] italic" },
      ],
      [
        { text: "    println!", cls: "text-[#f2c68a]" },
        { text: "(", cls: "text-slate-200" },
        { text: "\"Hello, {}!\"", cls: "text-[#99cc99]" },
        { text: ", moved);", cls: "text-slate-200" },
      ],
      [{ text: "}", cls: "text-slate-200" }],
    ],
  },
  python: {
    label: "Python",
    file: "cache_aside.py",
    lessonHref: "/lessons/backend-redis-caching-stampede",
    btnCls:
      "bg-[#e3f2fd] text-[#1565c0] border-[#bbdefb] hover:bg-[#d2e8fc] dark:bg-[#182636] dark:text-[#90caf9] dark:border-[#294463]",
    lines: [
      [
        { text: "async def ", cls: "text-[#cc99cc]" },
        { text: "get_order", cls: "text-[#f2c68a]" },
        { text: "(order_id: str):", cls: "text-slate-200" },
      ],
      [
        { text: "    key = ", cls: "text-slate-200" },
        { text: "f\"order:{order_id}\"", cls: "text-[#99cc99]" },
      ],
      [
        { text: "    if ", cls: "text-[#cc99cc]" },
        { text: "(hit := ", cls: "text-slate-200" },
        { text: "await ", cls: "text-[#cc99cc]" },
        { text: "redis.get(key)):", cls: "text-slate-200" },
      ],
      [
        { text: "        return ", cls: "text-[#cc99cc]" },
        { text: "json.loads(hit)", cls: "text-[#67cdcc]" },
      ],
      [
        { text: "    ", cls: "text-slate-200" },
        { text: "# Singleflight prevents stampede", cls: "text-[#7a8a7a] italic" },
      ],
      [
        { text: "    async with ", cls: "text-[#cc99cc]" },
        { text: "singleflight(key):", cls: "text-[#f2c68a]" },
      ],
      [
        { text: "        return await ", cls: "text-[#cc99cc]" },
        { text: "load_and_cache(key)", cls: "text-[#f2c68a]" },
      ],
    ],
  },
  sql: {
    label: "SQL",
    file: "explain_io.sql",
    lessonHref: "/lessons/pg-explain-analyze-buffers-io",
    btnCls:
      "bg-[#fce4ec] text-[#c62828] border-[#f8bbd9] hover:bg-[#fad2e0] dark:bg-[#311b23] dark:text-[#f48fb1] dark:border-[#522d3a]",
    lines: [
      [
        { text: "EXPLAIN ", cls: "text-[#cc99cc]" },
        { text: "(ANALYZE, BUFFERS, IO, WAL)", cls: "text-[#67cdcc]" },
      ],
      [
        { text: "SELECT ", cls: "text-[#cc99cc]" },
        { text: "id, total ", cls: "text-slate-200" },
        { text: "FROM ", cls: "text-[#cc99cc]" },
        { text: "orders", cls: "text-[#f2c68a]" },
      ],
      [
        { text: "WHERE ", cls: "text-[#cc99cc]" },
        { text: "tenant_id = ", cls: "text-slate-200" },
        { text: "42", cls: "text-[#f08d49]" },
      ],
      [
        { text: "  AND ", cls: "text-[#cc99cc]" },
        { text: "created_at >= ", cls: "text-slate-200" },
        { text: "now() - interval ", cls: "text-[#99cc99]" },
        { text: "'7 days'", cls: "text-[#99cc99]" },
        { text: ";", cls: "text-slate-300" },
      ],
    ],
  },
};

function stripMd(s: string): string {
  return s.replace(/`/g, "").replace(/\*\*/g, "");
}

function getTierBadge(tier: SkillTier, lang: "bn" | "en") {
  if (tier === "Apprentice") {
    return {
      label: lang === "bn" ? "সহজ" : "Easy",
      cls: "bg-[var(--brand)]/12 text-[var(--brand)] dark:text-[var(--brand)]",
    };
  }
  if (tier === "Practitioner") {
    return {
      label: lang === "bn" ? "মাঝারি" : "Medium",
      cls: "bg-[#ffa500]/15 text-[#c77c00] dark:text-[#ffc01e]",
    };
  }
  return {
    label: lang === "bn" ? "অ্যাডভান্সড" : "Hard",
    cls: "bg-[#ef4444]/12 text-[#dc2626] dark:text-[#ff6b6b]",
  };
}

export function HomeClient({ data }: { data: HomeViewData }) {
  const { lang, lessonStatus, mounted } = useApp();
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(HERO_SLIDES);
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeLibGroup, setActiveLibGroup] = useState<CourseGroup | "all">("all");
  const [practiceQuery, setPracticeQuery] = useState("");
  const [practiceTier, setPracticeTier] = useState<SkillTier | "All">("All");
  const [activePlayground, setActivePlayground] = useState<PlaygroundKey>("c");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/site-config")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: SiteConfigResponse | null) => {
        if (cancelled) return;
        const rawSlides = payload?.settings?.homepageHero;
        if (!Array.isArray(rawSlides) || rawSlides.length === 0) return;
        const activeSlides: HeroSlide[] = rawSlides
          .filter((s) => s && s.isActive !== false && (s.title?.en || s.title?.bn))
          .map((s, idx) => {
            const fallback = HERO_SLIDES[idx % HERO_SLIDES.length];
            return {
              id: s.id || `cms-slide-${idx}`,
              badge: s.badge ?? fallback.badge,
              title: s.title ?? fallback.title,
              subtitle: s.subtitle ?? fallback.subtitle,
              primaryHref: s.primaryHref || fallback.primaryHref,
              primaryLabel: s.primaryLabel ?? fallback.primaryLabel,
              secondaryHref: s.secondaryHref || fallback.secondaryHref,
              secondaryLabel: s.secondaryLabel ?? fallback.secondaryLabel,
              gradient: s.gradient || fallback.gradient,
              accentText: s.accentText || fallback.accentText,
              highlights: Array.isArray(s.highlights) ? s.highlights : fallback.highlights,
            };
          });
        if (activeSlides.length > 0) {
          setHeroSlides(activeSlides);
          setSlideIdx((prev) => (prev < activeSlides.length ? prev : 0));
        }
      })
      .catch(() => {
        // Keep built-in HERO_SLIDES silently for zero CLS
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const slide = heroSlides[slideIdx] ?? heroSlides[0] ?? HERO_SLIDES[0];

  const featuredCourses = useMemo(() => {
    const bySlug = new Map(data.courses.map((c) => [c.slug, c]));
    return FEATURED_TRACK_SLUGS.map((slug) => bySlug.get(slug))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .slice(0, 4);
  }, [data.courses]);

  const masterTopics = useMemo(
    () => [
      { href: "/courses/c", icon: Terminal, title: "C & Pointers", count: `${data.courses.find((c) => c.slug === "c")?.lessonCount ?? 0} ${lang === "bn" ? "লেসন" : "Lessons"}` },
      { href: "/courses/rust", icon: Cpu, title: "Rust Systems", count: `${data.courses.find((c) => c.slug === "rust")?.lessonCount ?? 0} ${lang === "bn" ? "লেসন" : "Lessons"}` },
      { href: "/courses/backend-engineering-polyglot", icon: Server, title: "Backend Core", count: `${data.courses.find((c) => c.slug === "backend-engineering-polyglot")?.lessonCount ?? 0} ${lang === "bn" ? "লেসন" : "Lessons"}` },
      { href: "/courses/devops-cloud-kubernetes", icon: Code2, title: "DevOps & K8s", count: `${data.courses.find((c) => c.slug === "devops-cloud-kubernetes")?.lessonCount ?? 0} ${lang === "bn" ? "লেসন" : "Lessons"}` },
      { href: "/courses/postgresql-internals-dba", icon: Database, title: "PostgreSQL DBA", count: `${data.courses.find((c) => c.slug === "postgresql-internals-dba")?.lessonCount ?? 0} ${lang === "bn" ? "লেসন" : "Lessons"}` },
      { href: "/courses/system-design", icon: Network, title: "Systems & Architecture", count: `${data.courses.find((c) => c.slug === "system-design")?.lessonCount ?? 0} ${lang === "bn" ? "লেসন" : "Lessons"}` },
      { href: "/courses/cybersecurity-ai", icon: ShieldAlert, title: "Security & AI", count: `${data.courses.find((c) => c.slug === "cybersecurity-ai")?.lessonCount ?? 0} ${lang === "bn" ? "লেসন" : "Lessons"}` },
    ],
    [data.courses, lang],
  );

  const filteredPractice = useMemo(() => {
    const q = practiceQuery.trim().toLowerCase();
    return data.practicePreview.filter((item) => {
      if (practiceTier !== "All" && item.tier !== practiceTier) return false;
      if (q) {
        const hay = `${item.title.bn} ${item.title.en} ${item.type} ${item.lessonSlug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data.practicePreview, practiceQuery, practiceTier]);

  const libraryCourses = useMemo(() => {
    if (activeLibGroup === "all") return data.courses;
    return data.courses.filter((c) => c.group === activeLibGroup);
  }, [data.courses, activeLibGroup]);

  const pg = PLAYGROUND_SAMPLES[activePlayground];

  return (
    <div className="w-full pb-0">
      {/* 1. Calm Editorial Hero (Stitch LearnCSHomeDesktop.html) */}
      <section className="w-full border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 sm:py-16">
          <h1 className="font-editorial text-[32px] font-bold leading-[1.24] tracking-[-0.015em] text-[var(--text)] text-balance sm:text-[46px]">
            {slide.title[lang]}
          </h1>
          <p className="max-w-2xl text-[15px] leading-[1.7] text-[var(--text-muted)] text-pretty sm:text-[17px]">
            {slide.subtitle[lang]}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href={slide.primaryHref}
              className="inline-flex items-center gap-2 rounded border border-[var(--brand)] bg-[var(--brand)] px-5 py-2.5 text-[14px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
            >
              <span>{slide.primaryLabel[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={slide.secondaryHref}
              className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-[14px] font-semibold text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <span>{slide.secondaryLabel[lang]}</span>
            </Link>
          </div>

          {/* Quick-Start Editorial Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {slide.highlights.map((chip) => (
              <Link
                key={chip.label}
                href={chip.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                <span>{chip.label}</span>
                <ArrowRight className="h-3 w-3 opacity-70" />
              </Link>
            ))}
          </div>

          {/* Subtle Editorial Slide Switcher */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)}
              aria-label="Previous slide"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] transition hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            {heroSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? "w-6 bg-[var(--brand)]" : "w-1.5 bg-[var(--border)] hover:bg-[var(--brand)]/60"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i + 1) % heroSlides.length)}
              aria-label="Next slide"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] transition hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Signature Dark Navy Promo Band (Zero -> Fellow Engineering Platform) */}
      <section className="w-full bg-[var(--tp-promo-navy)] px-5 py-12 text-white">
        <div className="mx-auto flex w-full max-w-full flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 text-center md:flex-row md:text-left">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6fcf73]">
              {lang === "bn" ? "ZERO → FELLOW ক্যারিয়ার প্ল্যাটফর্ম" : "ZERO → FELLOW ENGINEERING PLATFORM"}
            </span>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              {lang === "bn"
                ? `${data.counts.liveRoles}টি ক্যারিয়ার রোল ও ${data.counts.projects}টি গাইডেড প্রজেক্ট`
                : `${data.counts.liveRoles} Live Career Roles & ${data.counts.projects} Guided Projects`}
            </h2>
            <p className="max-w-2xl text-sm text-slate-300">
              {lang === "bn"
                ? "একটি গোছানো রোডম্যাপ ধরে C, Rust, Backend, PostgreSQL, DevOps ও System Design শেষ করো।"
                : "Follow structured tracks from fundamentals to Staff+ systems engineering with real portfolio milestones."}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/roles"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand)] px-6 py-3 text-sm font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
            >
              <Briefcase className="h-4 w-4" />
              <span>{lang === "bn" ? "রোডম্যাপ দেখো" : "Explore Roles"}</span>
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4" />
              <span>{lang === "bn" ? "সব কোর্স" : "All Courses"}</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-full space-y-12 px-4 py-10 sm:px-6 lg:px-8 sm:py-12">

        {/* 1. KarmoLabs 3-Pillar Ecosystem Band (Academy · Studio · Mentorship) */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
            <div className="space-y-1.5">
              <span className="inline-block rounded-full bg-[var(--brand)]/12 px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wide text-[var(--brand)]">
                KarmoLabs Ecosystem · karmolabs.com
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text)] sm:text-3xl">
                {lang === "bn"
                  ? "শুধু কোর্স নয় — পূর্ণাঙ্গ ইঞ্জিনিয়ারিং প্ল্যাটফর্ম"
                  : "More Than Courses — A Complete Engineering House"}
              </h2>
              <p className="max-w-2xl text-sm text-[var(--text-muted)]">
                {lang === "bn"
                  ? "একই ইন্ডাস্ট্রি স্ট্যান্ডার্ডে শেখা (Academy), সফটওয়্যার তৈরি করা (Studio) এবং ক্যারিয়ার গড়া (Mentorship)।"
                  : "Consistent industry standards across structured learning (Academy), real software delivery (Studio), and 1:1 guidance (Mentorship)."}
              </p>
            </div>
            <Link
              href="/playbook"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-xs font-bold text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "ওপেন প্লেবুক পড়ুন" : "Read Open Playbook"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Link
              href="/courses"
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5 transition hover:border-[var(--brand)]"
            >
              <div className="space-y-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand)]/12 text-[var(--brand)]">
                  <BookOpen className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-base font-bold text-[var(--text)]">
                  {lang === "bn" ? "১. KarmoLabs Academy" : "1. KarmoLabs Academy"}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "বাংলা ও ইংরেজিতে ৩২টি কোর্স, ৩০৫+ ডিপ লেসন, ইন্টারঅ্যাক্টিভ ভিজ্যুয়ালাইজার ও সার্টিফিকেশন এক্সাম।"
                    : "Bilingual 32-course curriculum, 305+ deep lessons, interactive visualizers & anti-cheat exams."}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand)] transition group-hover:translate-x-0.5">
                {lang === "bn" ? "কোর্স দেখুন" : "Explore Academy"} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/services"
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5 transition hover:border-[var(--brand)]"
            >
              <div className="space-y-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand)]/12 text-[var(--brand)]">
                  <Wrench className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-base font-bold text-[var(--text)]">
                  {lang === "bn" ? "২. KarmoLabs Studio" : "2. KarmoLabs Studio"}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "কাস্টম SaaS (.NET Core, Angular, Next.js), আর্কিটেকচার অডিট ও ক্লায়েন্ট প্রজেক্ট ডেলিভারি।"
                    : "Custom SaaS (.NET Core, Angular, Next.js), architecture audits, and client delivery."}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand)] transition group-hover:translate-x-0.5">
                {lang === "bn" ? "প্রজেক্ট সাবমিট করুন" : "Submit a Project"} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/mentorship"
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5 transition hover:border-[var(--brand)]"
            >
              <div className="space-y-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand)]/12 text-[var(--brand)]">
                  <Users className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-base font-bold text-[var(--text)]">
                  {lang === "bn" ? "৩. Mentorship & Talent Loop" : "3. Mentorship & Talent Loop"}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "১:১ লাইভ মেন্টরশিপ, মক ইন্টারভিউ এবং টপ সার্টিফায়েড স্টুডেন্টদের জন্য রিয়েল প্রজেক্টে কাজের সুযোগ।"
                    : "1:1 mentorship, live mock interviews, and real project paths for top certified learners."}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand)] transition group-hover:translate-x-0.5">
                {lang === "bn" ? "মেন্টরশিপ দেখুন" : "Join Mentorship"} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </section>

        {/* 1.5. Signature KarmoLabs Platform Features (4-Card Differentiator Strip) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
                {lang === "bn" ? "কেন KarmoLabs আলাদা?" : "Signature Platform Features"}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {lang === "bn"
                  ? "সাধারণ AI চ্যাটবটের বদলে হিউম্যান সাইকোলজি ও প্রোডাকশন বাস্তবতায় তৈরি শেখার পরিবেশ।"
                  : "Built on learning science, real failure simulations, and verifiable proof-of-work."}
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/war-room"
              className="group rounded-xl border border-rose-500/30 bg-[var(--surface)] p-5 shadow-sm transition hover:border-rose-500"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/12 text-rose-600 dark:text-rose-400">
                <ShieldAlert className="h-4.5 w-4.5" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                {lang === "bn" ? "War-Room আউটেজ ল্যাব" : "War-Room Outage Lab"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "৬টি রিয়েল প্রোডাকশন আউটেজ — লগ ও মেট্রিক দেখে নিজেই ঠিক করো (Productive Failure)।"
                  : "Debug 6 real production outages with telemetry & logs before seeing answers."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                {lang === "bn" ? "ওয়ার-রুমে যাও" : "Enter War-Room"} <ArrowRight className="h-3 w-3" />
              </span>
            </Link>

            <Link
              href="/courses/math-for-cs-ai"
              className="group rounded-xl border border-indigo-500/30 bg-[var(--surface)] p-5 shadow-sm transition hover:border-indigo-500"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/12 text-indigo-600 dark:text-indigo-400">
                <Brain className="h-4.5 w-4.5" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                {lang === "bn" ? "Socratic কোচ ও Math ট্র্যাক" : "Socratic Coach & Math"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "সরাসরি উত্তর না দিয়ে ৪-ধাপের প্রশ্নে শেখানো + নতুন Math for CS & AI কোর্স।"
                  : "4-step no-spoiler Socratic hints plus our new Math for CS, Eng & AI course."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {lang === "bn" ? "ম্যাথ শুরু করো" : "Start Math Track"} <ArrowRight className="h-3 w-3" />
              </span>
            </Link>

            <Link
              href="/u/guest"
              className="group rounded-xl border border-amber-500/30 bg-[var(--surface)] p-5 shadow-sm transition hover:border-amber-500"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400">
                <Award className="h-4.5 w-4.5" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                {lang === "bn" ? "Verified Profile ও এক্সাম" : "Verified Profile & Exams"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "২,৩৯১+ প্রশ্নের অ্যান্টি-চিটিং এক্সাম, `KL-` ব্যাজ ও শেয়ারযোগ্য Proof-of-Work প্রোফাইল।"
                  : "2,391-question anti-cheat bank, badges & shareable Proof-of-Work profile."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                {lang === "bn" ? "প্রোফাইল দেখো" : "View Profile"} <ArrowRight className="h-3 w-3" />
              </span>
            </Link>

            <Link
              href="/playbook"
              className="group rounded-xl border border-[var(--brand)]/30 bg-[var(--surface)] p-5 shadow-sm transition hover:border-[var(--brand)]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand)]/12 text-[var(--brand)]">
                <ShieldCheck className="h-4.5 w-4.5" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                {lang === "bn" ? "Open Engineering Playbook" : "Open Engineering Playbook"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "Modular Monolith, VSA, Git/PR চেকলিস্ট, সিকিউরিটি ও অপারেশনাল স্ট্যান্ডার্ড।"
                  : "Modular Monolith, VSA, PR checklists, security & SRE standards."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand)]">
                {lang === "bn" ? "প্লেবুক পড়ো" : "Read Playbook"} <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </div>
        </section>

        {/* 2. Featured Deep Engineering Tracks (.tpx-courses style) */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
                {lang === "bn" ? "জনপ্রিয় ডিপ ইঞ্জিনিয়ারিং ট্র্যাক" : "Featured Engineering Tracks"}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {lang === "bn"
                  ? "প্রতিটি ট্র্যাকে জিরো-গ্যাপ লেসন, ডায়াগ্রাম, কুইজ ও প্রোডাকশন কোড।"
                  : "Zero-gap lessons, interactive visualizers, quizzes & production-grade code."}
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand)] bg-[var(--brand-soft)] px-4 py-1.5 text-xs font-bold text-[var(--brand)] transition hover:bg-[var(--brand)] hover:text-[var(--on-brand)] dark:bg-[#1d311f] dark:text-[var(--brand)]"
            >
              <span>{lang === "bn" ? `সব ${data.counts.courses}টি কোর্স` : `All ${data.counts.courses} Courses`}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((course) => {
              const done = mounted
                ? course.lessonSlugs.filter((s) => lessonStatus[s] === "done").length
                : 0;
              return (
                <div
                  key={course.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#eceef2] bg-[var(--surface)] shadow-[0_4px_18px_rgba(20,30,50,0.06)] transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,30,50,0.12)] dark:border-[var(--border)]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 88% 14%, rgba(64,169,68,0.10), rgba(64,169,68,0) 40%)",
                  }}
                >
                  <div className="p-5 pb-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand)] dark:text-[var(--brand)]">
                          {course.contentStatus === "blueprint"
                            ? lang === "bn"
                              ? "ব্লুপ্রিন্ট"
                              : "BLUEPRINT"
                            : lang === "bn"
                              ? "ডিপ লাইভ ট্র্যাক"
                              : "DEEP LIVE TRACK"}
                        </span>
                        <h3 className="mt-1.5 text-[19px] font-extrabold leading-snug text-[#0f1b2d] dark:text-white">
                          {course.shortTitle}
                        </h3>
                      </div>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center">
                        <CourseBrandIcon slug={course.slug} />
                      </div>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                      {stripMd(course.tagline[lang])}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-left">
                      <div>
                        <div className="text-[18px] font-extrabold text-[#0f1b2d] dark:text-white">
                          {course.lessonCount}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          {lang === "bn" ? "মোট লেসন" : "Lessons"}
                        </div>
                      </div>
                      <div>
                        <div className="text-[18px] font-extrabold text-[#0f1b2d] dark:text-white">
                          {course.quizCount}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          {lang === "bn" ? "কুইজ প্রশ্ন" : "Quizzes"}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] px-5 py-3.5">
                    <span className="text-[13px] font-bold text-[var(--brand)] dark:text-[var(--brand)]">
                      {mounted && done > 0
                        ? `${done}/${course.lessonCount} ${lang === "bn" ? "সম্পন্ন" : "done"}`
                        : lang === "bn"
                          ? "১০০% ফ্রি"
                          : "100% Free"}
                    </span>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="rounded-lg bg-[var(--brand)] px-4 py-2 text-[13px] font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
                    >
                      {lang === "bn" ? "শুরু করো" : "Start Track"}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Master Core CS Topics (4-Col Dark Icon Boxes — .cards-grid) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
              {lang === "bn" ? "মূল CS টপিকগুলোতে দক্ষ হও" : "Master Core CS Topics"}
            </h2>
            <span className="text-xs font-semibold text-[var(--text-muted)]">
              {data.counts.lessons} {lang === "bn" ? "টি ডিপ লেসন" : "Deep Lessons"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {masterTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <Link
                  key={topic.href}
                  href={topic.href}
                  className="group flex items-center gap-3.5 rounded-[14px] border border-[var(--border)]/60 bg-[var(--surface)] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-[var(--brand)]/50 hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1a1a1a] text-white dark:bg-[#3a3a3a]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[14.5px] font-semibold text-[var(--text)] group-hover:text-[var(--brand-deep)]">
                      {topic.title}
                    </div>
                    <div className="text-[12px] font-semibold text-[var(--brand-deep)] dark:text-[var(--brand)]">
                      {topic.count}
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* 8th Emerald "See All" Card */}
            <Link
              href="/courses"
              className="flex items-center gap-3.5 rounded-[14px] border border-[var(--brand-deep)]/30 bg-[var(--surface)] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-[var(--brand-deep)] hover:shadow-[0_6px_20px_rgba(0,166,81,0.12)]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)] text-[var(--on-brand)]">
                <ArrowRight className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[14.5px] font-semibold text-[var(--text)]">
                  {lang === "bn" ? "সব কোর্স দেখো" : "See All Courses"}
                </div>
                <div className="text-[12px] font-semibold text-[var(--brand-deep)] dark:text-[var(--brand)]">
                  {data.counts.courses} {lang === "bn" ? "টি ট্র্যাক" : "Tracks"}
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* 3.5. The Boring Secret: 6-Step Practice Loop & 100-Day Mindset Strip */}
        <section className="rounded-[16px] border border-[var(--brand)]/35 bg-[var(--brand-soft)]/60 p-6 dark:bg-[#1d311f]/35 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand)] dark:text-[var(--brand)]">
                {lang === "bn" ? "টিউটোরিয়াল-হেল থেকে বেরিয়ে আসার ফর্মুলা" : "ANTI-TUTORIAL-HELL METHOD"}
              </span>
              <h2 className="mt-1 text-xl font-extrabold text-[var(--text)] sm:text-2xl">
                {lang === "bn"
                  ? "৬-ধাপের প্র্যাকটিস লুপ — চুপচাপ না পড়ে নিজে সমাধান করো"
                  : "The 6-Step Practice Loop — Produce, Don't Just Watch"}
              </h2>
            </div>
            <Link
              href="/projects?view=micro"
              className="rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
            >
              {lang === "bn" ? "১২টি Boring Starter দেখো »" : "Try 12 Boring Starters »"}
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { n: "1", bn: "ছোট কিছু বানাও", en: "Build Small" },
              { n: "2", bn: "আটকে যাও", en: "Get Stuck" },
              { n: "3", bn: "এরর তদন্ত করো", en: "Investigate" },
              { n: "4", bn: "নিজে ঠিক করো", en: "Fix It" },
              { n: "5", bn: "না দেখে আবার", en: "Rebuild Cold" },
              { n: "6", bn: "টুইস্ট যোগ করো", en: "Change & Vary" },
            ].map((s) => (
              <div
                key={s.n}
                className="flex items-center gap-2 rounded-xl border border-[var(--tp-sage-border)] bg-[var(--surface)] px-3.5 py-3 shadow-xs"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] font-mono-code text-[11px] font-extrabold text-[var(--on-brand)]">
                  {s.n}
                </span>
                <span className="text-[12.5px] font-bold text-[var(--text)]">{s[lang]}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs font-medium text-[var(--text-muted)]">
            {lang === "bn"
              ? "প্রতিদিনের মিনিমাম টার্গেট খুব ছোট রাখো: ১টি বাগ ফিক্স, ১টি ফাংশন, অথবা ১০ মিনিট ফোকাস — এভাবেই ১০০ দিনে ব্রেইন শার্প হয়ে ওঠে।"
              : "Keep your daily minimum tiny: 1 bug fix, 1 function, or 10 minutes — consistency over 100 days builds unstoppable instinct."}
          </p>
        </section>

        {/* 4. Warm Cream Coding Practice Section (#problems — #fffef8) */}
        <section
          id="problems"
          className="rounded-[16px] border border-[var(--tp-cream-border)] bg-[var(--tp-cream)] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--tp-table-border)] pb-5">
            <div>
              <h2 className="text-2xl font-extrabold text-[var(--text)]">
                {lang === "bn" ? "প্র্যাকটিস চ্যালেঞ্জ ও এক্সারসাইজ" : "All Coding Exercises & Practice"}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {lang === "bn"
                  ? `মোট ${data.counts.exercises}টি হাতে-কলমে এক্সারসাইজ — Apprentice, Practitioner ও Expert লেভেলে।`
                  : `${data.counts.exercises} hands-on exercises across Apprentice, Practitioner & Expert tiers.`}
              </p>
            </div>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "ফুল IDE খোলো" : "Open Full IDE"}</span>
            </Link>
          </div>

          {/* Filter Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={practiceQuery}
                onChange={(e) => setPracticeQuery(e.target.value)}
                placeholder={lang === "bn" ? "এক্সারসাইজ খুঁজো..." : "Search exercises..."}
                className="w-full rounded-lg border border-[var(--tp-table-border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text)] outline-none focus:border-[var(--brand)]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Apprentice", "Practitioner", "Expert"] as const).map((tier) => {
                const active = practiceTier === tier;
                const label =
                  tier === "All"
                    ? lang === "bn"
                      ? "সব"
                      : "All"
                    : tier === "Apprentice"
                      ? lang === "bn"
                        ? "সহজ"
                        : "Easy"
                      : tier === "Practitioner"
                        ? lang === "bn"
                          ? "মাঝারি"
                          : "Medium"
                        : lang === "bn"
                          ? "অ্যাডভান্সড"
                          : "Hard";
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setPracticeTier(tier)}
                    className={`rounded-lg border px-4 py-2 text-xs font-bold transition cursor-pointer ${
                      active
                        ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                        : "border-[var(--tp-table-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Table */}
          <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--tp-table-border)] bg-[var(--surface)]">
            <table className="w-full min-w-[600px] text-left text-[13.5px]">
              <thead className="bg-black/[0.03] text-[11.5px] font-bold uppercase tracking-wide text-[var(--text-muted)] dark:bg-white/[0.04]">
                <tr>
                  <th className="px-4 py-3">{lang === "bn" ? "শিরোনাম" : "Exercise Title"}</th>
                  <th className="px-4 py-3">{lang === "bn" ? "ধরন" : "Type"}</th>
                  <th className="px-4 py-3">{lang === "bn" ? "লেভেল" : "Difficulty"}</th>
                  <th className="px-4 py-3 text-right">{lang === "bn" ? "অ্যাকশন" : "Action"}</th>
                </tr>
              </thead>
              <tbody>
                {filteredPractice.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
                      {lang === "bn" ? "কোনো এক্সারসাইজ পাওয়া যায়নি।" : "No matching exercises found."}
                    </td>
                  </tr>
                ) : (
                  filteredPractice.slice(0, 8).map((item, i) => {
                    const badge = getTierBadge(item.tier, lang);
                    return (
                      <tr
                        key={item.id}
                        className={`border-t border-[var(--tp-table-border)] transition hover:bg-[var(--brand)]/[0.06] ${
                          i % 2 === 1 ? "bg-black/[0.015] dark:bg-white/[0.02]" : ""
                        }`}
                      >
                        <td className="px-4 py-3 font-semibold text-[var(--text)]">
                          <Link
                            href={`/lessons/${item.lessonSlug}`}
                            className="hover:text-[var(--brand-deep)]"
                          >
                            {stripMd(item.title[lang])}
                          </Link>
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-black/[0.05] px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--text-muted)] dark:bg-white/10">
                            {item.type}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-block rounded px-2.5 py-0.5 text-[11.5px] font-bold ${badge.cls}`}>
                            {badge.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link
                            href={`/lessons/${item.lessonSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-deep)] hover:underline dark:text-[var(--brand)]"
                          >
                            {lang === "bn" ? "সমাধান করো »" : "Solve »"}
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Signature TutorialsPoint .proto6-layout Tutorials Library Split Showcase */}
        <section className="grid grid-cols-1 gap-7 py-2 lg:grid-cols-[310px_1fr]">
          {/* Left Emerald Gradient Category Sidebar */}
          <aside className="rounded-[20px] bg-gradient-to-b from-[var(--brand-deep)] to-[#146c43] p-6 text-white shadow-md">
            <h2 className="text-[26px] font-extrabold leading-tight">
              {lang === "bn" ? "টিউটোরিয়াল লাইব্রেরি" : "Tutorials Library"}
            </h2>
            <p className="mt-1.5 text-[13.5px] text-white/90">
              {lang === "bn"
                ? "ক্যাটাগরি বেছে নাও এবং যেকোনো কোর্স শুরু করো।"
                : "Choose a category and start reading right away."}
            </p>

            <div className="mt-6 space-y-2">
              <button
                type="button"
                onClick={() => setActiveLibGroup("all")}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[13.5px] font-semibold transition cursor-pointer ${
                  activeLibGroup === "all"
                    ? "bg-white/28 shadow-xs"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                <span>{lang === "bn" ? "সব ক্যাটাগরি" : "All Categories"}</span>
                <span className="rounded-[10px] bg-white/20 px-2.5 py-0.5 font-mono-code text-[11.5px]">
                  {data.courses.length}
                </span>
              </button>

              {data.courseGroups.map((group) => {
                const active = activeLibGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveLibGroup(group.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[13.5px] font-medium transition cursor-pointer ${
                      active ? "bg-white/28 font-semibold shadow-xs" : "bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    <span className="truncate">{group.label[lang]}</span>
                    <span className="ml-2 shrink-0 rounded-[10px] bg-white/20 px-2.5 py-0.5 font-mono-code text-[11.5px]">
                      {group.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right 5-Column White Tech Cards Grid */}
          <div className="grid grid-cols-2 content-start gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
            {libraryCourses.map((course) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className="group relative flex flex-col items-center rounded-2xl border border-[#ececec] bg-[var(--surface)] px-4 py-6 text-center transition hover:-translate-y-0.5 hover:border-[var(--brand-deep)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] dark:border-[var(--border)] dark:hover:border-[var(--brand)]"
              >
                {course.contentStatus === "blueprint" && (
                  <span className="absolute right-2 top-2 rounded bg-amber-500/15 px-1.5 py-0.5 text-[9.5px] font-bold uppercase text-amber-700 dark:text-amber-300">
                    {lang === "bn" ? "প্ল্যান" : "SOON"}
                  </span>
                )}
                <div className="flex h-[52px] w-[52px] items-center justify-center transition-transform group-hover:scale-105">
                  <CourseBrandIcon slug={course.slug} />
                </div>
                <span className="mt-3 text-[13.5px] font-semibold leading-snug text-[var(--text)]">
                  {course.shortTitle}
                </span>
                <span className="mt-1 font-mono-code text-[11px] font-medium text-[var(--text-muted)]">
                  {course.contentStatus === "blueprint"
                    ? lang === "bn"
                      ? "প্ল্যানড"
                      : "Planned"
                    : lang === "bn"
                      ? `${course.lessonCount} লেসন`
                      : `${course.lessonCount} lessons`}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Joined 2-Part Warm Cream Toolbox + Start Coding in Seconds (.dev-tools-card + .coding-ground-card) */}
        <section className="overflow-hidden rounded-[16px] border border-[var(--tp-cream-border)] shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          {/* Top Part: Yellow-Cream Toolbox Strip (#fffade) */}
          <div className="bg-[var(--tp-yellow-cream)] px-6 py-8 sm:px-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[26px] font-extrabold text-[var(--text)]">
                {lang === "bn" ? "ইঞ্জিনিয়ারিং " : "Developer "}
                <span className="text-[var(--brand-deep)]">{lang === "bn" ? "টুলবক্স" : "Toolbox"}</span>
              </h2>
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                {lang === "bn" ? "হাতে-কলমে শেখার সব ল্যাব এক জায়গায়" : "Interactive labs & learning paths"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
              {[
                { href: "/practice", icon: FlaskConical, bn: "কোডিং প্র্যাকটিস", en: "Coding Ground" },
                { href: "/projects", icon: FolderGit2, bn: "গাইডেড প্রজেক্ট", en: "Project Labs" },
                { href: "/roles", icon: Briefcase, bn: "ক্যারিয়ার রোল", en: "Career Paths" },
                { href: "/dashboard", icon: LayoutDashboard, bn: "প্রগ্রেস ট্র্যাকার", en: "Dashboard" },
              ].map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group flex flex-col items-center justify-center rounded-xl border border-[#e8e6d9] bg-[var(--surface)] p-5 text-center transition hover:-translate-y-0.5 hover:border-[var(--brand-deep)] dark:border-[var(--border)]"
                  >
                    <Icon className="h-8 w-8 text-[var(--brand-deep)] transition-transform group-hover:scale-110" />
                    <span className="mt-2.5 text-[13.5px] font-semibold text-[var(--text)]">
                      {tool[lang]}
                    </span>
                  </Link>
                );
              })}

              <Link
                href="/roadmap"
                className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-deep)] to-[#146c43] p-5 text-center text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-95"
              >
                <Compass className="h-8 w-8 text-white" />
                <span className="mt-2.5 text-[13.5px] font-bold">
                  {lang === "bn" ? "সব দেখো »" : "View Roadmap »"}
                </span>
              </Link>
            </div>
          </div>

          {/* Bottom Part: Warm Cream Coding Ground 2-Col Live Preview (#fffef8) */}
          <div className="border-t border-[var(--tp-cream-border)] bg-[var(--tp-cream)] px-6 py-12 sm:px-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              {/* Left Code Preview Card */}
              <div className="rounded-xl border border-[#d6d6d6] bg-[var(--surface)] p-4 shadow-sm dark:border-[var(--border)]">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs font-semibold text-[var(--text-muted)]">
                    {pg.file}
                  </span>
                  <Link
                    href={pg.lessonHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-deep)] px-3.5 py-1.5 text-[12px] font-bold text-white transition hover:bg-[#146c43]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>{lang === "bn" ? "এডিট ও রান" : "Edit & Run"}</span>
                  </Link>
                </div>

                <div className="overflow-x-auto rounded-xl bg-[#1a1a2e] px-5 py-5 font-mono-code text-[13.5px] leading-[1.8] text-slate-100">
                  {pg.lines.map((line, i) => (
                    <div key={i} className="min-h-[1.35rem] whitespace-pre">
                      {line.map((tok, ti) => (
                        <span key={ti} className={tok.cls}>
                          {tok.text}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Copy + 2x2 Signature Pastel Pills */}
              <div className="space-y-4">
                <h2 className="text-3xl font-extrabold leading-tight text-[var(--text)] sm:text-[40px]">
                  {lang === "bn" ? "কয়েক সেকেন্ডেই শুরু করো " : "Start Coding "}
                  <span className="text-[var(--brand-deep)]">
                    {lang === "bn" ? "কোডিং!" : "in Seconds"}
                  </span>
                </h2>
                <p className="text-[17px] font-semibold text-[var(--text)]/85">
                  {lang === "bn"
                    ? "নিচের ভাষা বেছে নিয়ে সাথে সাথে কোড প্রিভিউ ও লেসন খোলো।"
                    : "Pick a language below to preview code and jump straight into the lab."}
                </p>
                <span className="inline-block rounded bg-[var(--brand-deep)] px-3.5 py-1.5 text-[12.5px] font-bold text-white">
                  {lang === "bn" ? "ইন-ব্রাউজার IDE ও ভিজ্যুয়ালাইজার" : "Interactive Labs & Visualizers"}
                </span>

                <div className="grid max-w-md grid-cols-2 gap-3 pt-2">
                  {(["c", "rust", "python", "sql"] as PlaygroundKey[]).map((key) => {
                    const sample = PLAYGROUND_SAMPLES[key];
                    const selected = activePlayground === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActivePlayground(key)}
                        className={`rounded-[10px] border px-6 py-3.5 text-[15px] font-bold transition cursor-pointer ${
                          sample.btnCls
                        } ${selected ? "ring-2 ring-[var(--brand-deep)] ring-offset-1 dark:ring-offset-[#1a1a1a]" : ""}`}
                      >
                        {sample.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
