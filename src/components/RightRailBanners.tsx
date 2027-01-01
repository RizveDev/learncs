"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export interface BannerItem {
  id: string;
  placement?: "course_right_rail" | "lesson_right_rail" | "course_footer" | string;
  targetCourseSlug?: string | null;
  badgeBn: string;
  badgeEn: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
  ctaLabelBn: string;
  ctaLabelEn: string;
  ctaHref: string;
  accent: "emerald" | "amber" | "navy";
  isActive?: boolean;
  priority?: number;
}

interface RightRailBannersProps {
  courseSlug?: string;
  compact?: boolean;
  placement?: "course_right_rail" | "lesson_right_rail";
}

function getDefaultBanners(courseSlug?: string): BannerItem[] {
  const examHref = courseSlug ? `/courses/${courseSlug}/exam` : "/courses";
  const proCertHref = courseSlug
    ? `/mentorship?plan=live-interview-cert&course=${encodeURIComponent(courseSlug)}`
    : "/mentorship?plan=live-interview-cert";

  return [
    {
      id: "default-mentorship",
      placement: "course_right_rail",
      badgeBn: "১-অন-১ মেন্টরশিপ",
      badgeEn: "1-ON-1 MENTORSHIP",
      titleBn: "সিনিয়র ইঞ্জিনিয়ারের সাথে ১-অন-১ গাইডেন্স",
      titleEn: "1-on-1 Engineering Mentorship",
      bodyBn:
        "ক্যারিয়ার রোডম্যাপ, GitHub/CV অডিট, কোড রিভিউ ও প্রোডাকশন আর্কিটেকচার সাপোর্ট সরাসরি লাইভ কলে।",
      bodyEn:
        "Career roadmap, CV/GitHub audit, code reviews, and real-world engineering guidance on live calls.",
      ctaLabelBn: "মেন্টরশিপ দেখো",
      ctaLabelEn: "Explore Mentorship",
      ctaHref: "/mentorship",
      accent: "navy",
      isActive: true,
      priority: 100,
    },
    {
      id: "default-pro-zoom-cert",
      placement: "course_right_rail",
      badgeBn: "গোল্ড সিল · লাইভ জুম",
      badgeEn: "GOLD SEAL · LIVE ZOOM",
      titleBn: "লাইভ জুম ইন্টারভিউ সার্টিফিকেট",
      titleEn: "Live Zoom Interview Certificate",
      bodyBn:
        "প্রোক্টরড এক্সাম + ৩০ মিনিটের লাইভ টেকনিক্যাল ইন্টারভিউ পাস করে অর্জন করো গোল্ড সিল ও ভেরিফায়েড ফিডব্যাক।",
      bodyEn:
        "Pass a live proctored technical interview on Zoom to earn the Gold Seal badge & interviewer notes.",
      ctaLabelBn: "গোল্ড সিল বুক করো",
      ctaLabelEn: "Book Gold Seal",
      ctaHref: proCertHref,
      accent: "amber",
      isActive: true,
      priority: 90,
    },
    {
      id: "default-free-exam",
      placement: "course_right_rail",
      badgeBn: "১০০% ফ্রি এক্সাম",
      badgeEn: "100% FREE EXAM",
      titleBn: "ফ্রি অনলাইন এক্সাম ও সার্টিফিকেট",
      titleEn: "Free Online Exam & Certificate",
      bodyBn:
        "কোর্স ৮০% সম্পন্ন করে ৩৫টি র‍্যান্ডম MCQ এক্সাম দাও — ৭৫% পেলেই ইনস্ট্যান্ট QR ভেরিফায়েড সার্টিফিকেট!",
      bodyEn:
        "Complete 80% of lessons and pass 35 randomized MCQs (75%+) for an instant QR-verified certificate.",
      ctaLabelBn: "ফাইনাল এক্সাম দাও",
      ctaLabelEn: "Take Final Exam",
      ctaHref: examHref,
      accent: "emerald",
      isActive: true,
      priority: 80,
    },
  ];
}

function normalizeBanner(raw: Record<string, unknown>, courseSlug?: string): BannerItem | null {
  if (!raw || typeof raw !== "object") return null;
  if (raw.isActive === false || raw.is_active === false) return null;

  const pickStr = (camel: string, snake: string, nested?: string): string => {
    const c = raw[camel];
    if (typeof c === "string" && c.trim()) return c;
    const s = raw[snake];
    if (typeof s === "string" && s.trim()) return s;
    if (nested && typeof raw[nested] === "object" && raw[nested] !== null) {
      const n = (raw[nested] as Record<string, unknown>)[camel.endsWith("Bn") ? "bn" : "en"];
      if (typeof n === "string" && n.trim()) return n;
    }
    return "";
  };

  const titleEn = pickStr("titleEn", "title_en", "title");
  const titleBn = pickStr("titleBn", "title_bn", "title") || titleEn;
  if (!titleEn && !titleBn) return null;

  const rawHref =
    (typeof raw.ctaHref === "string" && raw.ctaHref) ||
    (typeof raw.cta_href === "string" && raw.cta_href) ||
    "/mentorship";

  const resolvedHref = courseSlug
    ? rawHref
        .replace(/\{courseSlug\}|\{slug\}|<slug>/g, encodeURIComponent(courseSlug))
        .replace(/\/courses\/\/exam/, `/courses/${courseSlug}/exam`)
    : rawHref.replace(/\{courseSlug\}|\{slug\}|<slug>/g, "");

  const rawAccent = String(raw.accent ?? "emerald").toLowerCase();
  const accent: "emerald" | "amber" | "navy" =
    rawAccent === "amber" ? "amber" : rawAccent === "navy" ? "navy" : "emerald";

  return {
    id: String(raw.id ?? titleEn),
    placement: String(raw.placement ?? "course_right_rail"),
    targetCourseSlug: (raw.targetCourseSlug ?? raw.target_course_slug ?? null) as string | null,
    badgeBn: pickStr("badgeBn", "badge_bn", "badge") || "LearnCS",
    badgeEn: pickStr("badgeEn", "badge_en", "badge") || "LearnCS",
    titleBn,
    titleEn: titleEn || titleBn,
    bodyBn: pickStr("bodyBn", "body_bn", "body"),
    bodyEn: pickStr("bodyEn", "body_en", "body"),
    ctaLabelBn: pickStr("ctaLabelBn", "cta_label_bn", "ctaLabel") || "বিস্তারিত দেখো",
    ctaLabelEn: pickStr("ctaLabelEn", "cta_label_en", "ctaLabel") || "Learn More",
    ctaHref: resolvedHref || "/mentorship",
    accent,
    isActive: true,
    priority: typeof raw.priority === "number" ? raw.priority : 50,
  };
}

export function RightRailBanners({
  courseSlug,
  compact = false,
  placement,
}: RightRailBannersProps) {
  const { lang } = useApp();
  const defaults = useMemo(() => getDefaultBanners(courseSlug), [courseSlug]);
  const [banners, setBanners] = useState<BannerItem[]>(defaults);

  useEffect(() => {
    setBanners(defaults);
  }, [defaults]);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams();
    if (courseSlug) params.set("courseSlug", courseSlug);
    if (placement) params.set("placement", placement);
    const qs = params.toString();

    fetch(`/api/banners${qs ? `?${qs}` : ""}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const list: unknown[] = Array.isArray(data)
          ? data
          : Array.isArray(data.banners)
            ? data.banners
            : [];
        const normalized = list
          .map((item) => normalizeBanner(item as Record<string, unknown>, courseSlug))
          .filter((b): b is BannerItem => b !== null)
          .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));

        if (normalized.length > 0) {
          setBanners(normalized);
        }
      })
      .catch(() => {
        // Keep built-in defaults silently so zero layout shift or console noise
      });

    return () => {
      cancelled = true;
    };
  }, [courseSlug, placement]);

  const visibleBanners = compact ? banners.slice(0, 3) : banners;

  return (
    <div
      className="w-full space-y-4"
      aria-label={lang === "bn" ? "মেন্টরশিপ ও সার্টিফিকেশন ব্যানার" : "Mentorship & Certification"}
    >
      {visibleBanners.map((banner) => {
        const isNavy = banner.accent === "navy";
        const isAmber = banner.accent === "amber";

        const cardCls = isNavy
          ? "border-[#2a352e] bg-[#121814] text-[#e8ede9] dark:border-[#344239] dark:bg-[#0e1410]"
          : isAmber
            ? "border-amber-500/40 bg-gradient-to-br from-amber-500/[0.11] via-[var(--surface)] to-amber-500/[0.04] text-[var(--text)]"
            : "border-[var(--brand)]/35 bg-gradient-to-br from-[var(--brand)]/[0.08] via-[var(--surface)] to-[var(--surface-alt)] text-[var(--text)]";

        const badgeCls = isNavy
          ? "bg-emerald-400/15 text-emerald-300 border border-emerald-400/25"
          : isAmber
            ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"
            : "bg-[var(--brand)]/12 text-[var(--brand)] border border-[var(--brand)]/25";

        const ctaCls = isNavy
          ? "bg-[#86d8a5] text-[#00391f] hover:bg-[#98eab7]"
          : isAmber
            ? "bg-amber-600 text-white hover:bg-amber-500 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            : "bg-[var(--brand)] text-[var(--on-brand)] hover:bg-[var(--brand-hover)]";

        const Icon = isNavy ? Users : isAmber ? Video : Award;

        return (
          <div
            key={banner.id}
            className={`relative overflow-hidden rounded-xl border transition-all duration-200 hover:shadow-md ${cardCls} ${
              compact ? "p-3.5 space-y-2.5" : "p-4.5 space-y-3"
            }`}
          >
            {/* Subtle corner glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full blur-2xl ${
                isNavy
                  ? "bg-emerald-400/15"
                  : isAmber
                    ? "bg-amber-400/20"
                    : "bg-emerald-500/15"
              }`}
            />

            <div className="relative flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold tracking-wide uppercase ${badgeCls}`}
              >
                {isAmber ? (
                  <Sparkles className="h-3 w-3 shrink-0" />
                ) : isNavy ? (
                  <ShieldCheck className="h-3 w-3 shrink-0" />
                ) : (
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                )}
                <span>{lang === "bn" ? banner.badgeBn : banner.badgeEn}</span>
              </span>
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isNavy
                    ? "text-emerald-300/80"
                    : isAmber
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-[var(--brand)]"
                }`}
              />
            </div>

            <div className="relative space-y-1.5">
              <h3
                className={`font-bold leading-snug ${
                  compact ? "text-[14px]" : "text-[15.5px]"
                } ${isNavy ? "text-white" : "text-[var(--text)]"}`}
              >
                {lang === "bn" ? banner.titleBn : banner.titleEn}
              </h3>

              {(banner.bodyBn || banner.bodyEn) && (
                <p
                  className={`leading-[1.6] ${
                    compact ? "text-[12px] line-clamp-3" : "text-[13px]"
                  } ${isNavy ? "text-[#c3d0c7]" : "text-[var(--text-muted)]"}`}
                >
                  {lang === "bn" ? banner.bodyBn : banner.bodyEn}
                </p>
              )}
            </div>

            <Link
              href={banner.ctaHref}
              className={`relative inline-flex w-full items-center justify-center gap-1.5 rounded-lg font-semibold transition ${
                compact ? "px-3 py-1.5 text-[12.5px]" : "px-3.5 py-2 text-[13px]"
              } ${ctaCls}`}
            >
              <span>{lang === "bn" ? banner.ctaLabelBn : banner.ctaLabelEn}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
