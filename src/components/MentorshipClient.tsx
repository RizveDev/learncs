"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Award,
  BadgeCheck,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  ExternalLink,
  HeartHandshake,
  HelpCircle,
  Loader2,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Ticket,
  Users,
  Video,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { COURSES } from "@/data/courses";
import type {
  MentorshipBooking,
  MentorshipPlan,
  PaymentMethod,
} from "@/types/certification";

interface PaymentInstructionItem {
  label: string;
  number: string;
  noteBn: string;
  noteEn: string;
}

interface PaymentInstructions {
  bkash: PaymentInstructionItem;
  nagad: PaymentInstructionItem;
  bank: PaymentInstructionItem;
}

function normalizeInstruction(
  raw: unknown,
  fallback: PaymentInstructionItem
): PaymentInstructionItem {
  if (!raw) return fallback;
  if (typeof raw === "string") {
    return { ...fallback, number: raw, noteBn: raw, noteEn: raw };
  }
  if (typeof raw === "object") {
    const obj = raw as Record<string, unknown>;
    return {
      label: typeof obj.label === "string" && obj.label ? obj.label : fallback.label,
      number: typeof obj.number === "string" && obj.number ? obj.number : fallback.number,
      noteBn: typeof obj.noteBn === "string" && obj.noteBn ? obj.noteBn : fallback.noteBn,
      noteEn: typeof obj.noteEn === "string" && obj.noteEn ? obj.noteEn : fallback.noteEn,
    };
  }
  return fallback;
}

function renderBi(val: unknown, lang: "bn" | "en"): string {
  if (typeof val === "string") return val;
  if (val && typeof val === "object") {
    const obj = val as { bn?: unknown; en?: unknown };
    const picked = lang === "bn" ? (obj.bn ?? obj.en) : (obj.en ?? obj.bn);
    return typeof picked === "string" ? picked : String(picked ?? "");
  }
  return "";
}

const DEFAULT_PLANS: MentorshipPlan[] = [
  {
    id: "plan-career-audit",
    slug: "career-roadmap-audit",
    title: {
      bn: "১-অন-১ ক্যারিয়ার ও রোডম্যাপ অডিট",
      en: "1-on-1 Career & Roadmap Audit",
    },
    description: {
      bn: "আপনার বর্তমান স্কিল, CV, GitHub প্রোফাইল ও টার্গেট রোল বিশ্লেষণ করে ৯০ দিনের পার্সোনালাইজড রোডম্যাপ।",
      en: "Deep audit of your current skills, CV, GitHub portfolio, and target role with a clear 90-day engineering roadmap.",
    },
    planType: "mentorship",
    durationLabel: { bn: "৪৫ মিনিট · ১টি জুম সেশন", en: "45 min · 1 Zoom Session" },
    priceBdt: 1000,
    priceUsd: 12,
    features: [
      { bn: "৪৫ মিনিট লাইভ ১-অন-১ জুম কল", en: "45-minute live 1-on-1 Zoom call" },
      { bn: "CV, LinkedIn ও GitHub প্রোজেক্ট অডিট", en: "CV, LinkedIn & GitHub portfolio audit" },
      { bn: "কাস্টম ৯০-দিনের লার্নিং ও প্রোজেক্ট প্ল্যান", en: "Custom 90-day learning & project plan" },
      { bn: "সেশন রেকর্ডিং ও লিখিত অ্যাকশন নোট", en: "Session notes & written action checklist" },
    ],
    calLink: null,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "plan-monthly-mentorship",
    slug: "monthly-mentorship",
    title: {
      bn: "মাসিক ১-অন-১ ইঞ্জিনিয়ারিং মেন্টরশিপ",
      en: "Monthly 1-on-1 Engineering Mentorship",
    },
    description: {
      bn: "সাপ্তাহিক জুম কল, রিয়েল কোড/PR রিভিউ, সিস্টেম ডিজাইন গাইডেন্স এবং ইন্টারভিউ প্রিপারেশন।",
      en: "Weekly 1-on-1 Zoom calls, real code & PR reviews, system design guidance, and mock interview prep.",
    },
    planType: "mentorship",
    durationLabel: { bn: "১ মাস · ৪টি সাপ্তাহিক কল", en: "1 Month · 4 Weekly Calls" },
    priceBdt: 5000,
    priceUsd: 59,
    features: [
      { bn: "প্রতি সপ্তাহে ৪৫–৬০ মিনিটের ১-অন-১ জুম কল (৪টি)", en: "4 weekly 45–60 min 1-on-1 Zoom calls" },
      { bn: "আপনার প্রোজেক্টের লাইভ কোড ও PR রিভিউ", en: "Hands-on code & PR review on your projects" },
      { bn: "WhatsApp / Discord-এ অ্যাসিঙ্ক Q&A সাপোর্ট", en: "Async Q&A support via WhatsApp / Discord" },
      { bn: "সিস্টেম ডিজাইন ও মক টেকনিক্যাল ইন্টারভিউ", en: "System design & mock technical interviews" },
    ],
    calLink: null,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "plan-live-interview-cert",
    slug: "live-interview-cert",
    title: {
      bn: "লাইভ জুম টেকনিক্যাল ইন্টারভিউ ও প্রো গোল্ড সার্টিফিকেট",
      en: "Live Zoom Technical Interview & Pro Gold Certificate",
    },
    description: {
      bn: "লাইভ প্রোক্টরড এক্সাম + সরাসরি জুম টেকনিক্যাল ইন্টারভিউ দিয়ে অর্জন করুন গোল্ড সিল ভেরিফায়েড সার্টিফিকেট।",
      en: "Pass a live proctored evaluation + 1-on-1 Zoom technical interview to earn a Gold Seal verified certificate.",
    },
    planType: "live_interview_cert",
    durationLabel: { bn: "৪৫–৬০ মিনিট · লাইভ প্রোক্টরড", en: "45–60 min · Live Proctored" },
    priceBdt: 1500,
    priceUsd: 19,
    features: [
      { bn: "লাইভ জুম প্রোক্টরড টেকনিক্যাল ইন্টারভিউ", en: "Live Zoom proctored technical interview" },
      { bn: "গোল্ড সিল ভেরিফায়েড সার্টিফিকেট (/verify/[code])", en: "Gold Seal verified certificate (/verify/[code])" },
      { bn: "ইন্টারভিউয়ার ফিডব্যাক, QR কোড ও Open Badges 3.0", en: "Interviewer feedback, QR code & Open Badges 3.0" },
      { bn: "LinkedIn-এ ১-ক্লিক ভেরিফায়েড ক্রেডেনশিয়াল যুক্ত", en: "1-click verified credential link for LinkedIn" },
    ],
    calLink: null,
    isActive: true,
    sortOrder: 3,
  },
];

const DEFAULT_PAYMENT_INSTRUCTIONS: PaymentInstructions = {
  bkash: {
    label: "bKash (Personal / Send Money)",
    number: "01700-000000",
    noteBn: "Send Money করে TrxID ও প্রেরকের নম্বর নিচে দিন।",
    noteEn: "Use Send Money and enter the TrxID and sender number below.",
  },
  nagad: {
    label: "Nagad (Personal / Send Money)",
    number: "01700-000000",
    noteBn: "Nagad Send Money করে TrxID সাবমিট করুন।",
    noteEn: "Use Nagad Send Money and submit your TrxID below.",
  },
  bank: {
    label: "Bank Transfer / NPSB / BEFTN",
    number: "LearnCS BD · A/C 0000-0000-0000 (City Bank)",
    noteBn: "ব্যাংক ট্রান্সফার রেফারেন্স নম্বর TrxID ঘরে দিন।",
    noteEn: "Enter your bank transfer reference number in the TrxID field.",
  },
};

const FAQS = [
  {
    q: {
      bn: "LearnCS-এর কোর্সগুলো কি সবসময়ই ১০০% ফ্রি থাকবে?",
      en: "Will LearnCS courses always remain 100% free?",
    },
    a: {
      bn: "হ্যাঁ! সব কোর্স, ইন্টারঅ্যাকটিভ ভিজ্যুয়ালাইজার, প্র্যাকটিস ল্যাব এবং ফ্রি অনলাইন এক্সাম ও সার্টিফিকেট সবার জন্য চিরকাল ১০০% ফ্রি থাকবে। ১-অন-১ মেন্টরশিপ ও লাইভ জুম ইন্টারভিউ সার্টিফিকেটের আয় প্ল্যাটফর্মের সার্ভার, কনটেন্ট রিসার্চ ও উন্নয়নে ব্যয় হয়।",
      en: "Yes! All courses, interactive visualizers, practice labs, and the Free Online Verified Exam & Certificate remain 100% free forever. Revenue from optional 1-on-1 mentorship and Live Zoom interviews sustains infrastructure and new course authoring.",
    },
  },
  {
    q: {
      bn: "ফ্রি সার্টিফিকেট আর প্রো গোল্ড (লাইভ জুম) সার্টিফিকেটের মধ্যে পার্থক্য কী?",
      en: "What is the difference between the Free Certificate and the Pro Gold Live Zoom Certificate?",
    },
    a: {
      bn: "ফ্রি সার্টিফিকেট কোর্স ≥৮০% সম্পন্ন ও অনলাইন অ্যান্টি-চিট MCQ এক্সাম (≥৭৫%) পাস করলে অটো ইস্যু হয়। আর প্রো গোল্ড সার্টিফিকেটে একজন সিনিয়র ইঞ্জিনিয়ারের সাথে লাইভ জুম টেকনিক্যাল ইন্টারভিউ ও প্রোক্টরড অ্যাসেসমেন্ট থাকে—যার গোল্ড সিল ও ইন্টারভিউয়ার নোট পাবলিক /verify/[code] পেজে রিক্রুটাররা দেখতে পারেন।",
      en: "The Free Verified Certificate is auto-issued when you finish ≥80% of a course and pass the anti-cheat online MCQ exam (≥75%). The Pro Gold Certificate adds a live proctored Zoom technical interview with a senior engineer, displaying a Gold Seal and interviewer evaluation on your public /verify/[code] credential.",
    },
  },
  {
    q: {
      bn: "bKash বা Nagad-এ পেমেন্ট করার পর কতক্ষণে কনফার্মেশন পাব?",
      en: "How long does bKash / Nagad TrxID verification take?",
    },
    a: {
      bn: "বুকিং সাবমিট করার পর সাধারণত ২–১২ ঘণ্টার মধ্যে আমাদের টিম আপনার TrxID ভেরিফাই করে WhatsApp ও ইমেইলে Zoom / Cal.com শিডিউলিং লিংক পাঠিয়ে দেয়।",
      en: "Our team verifies your TrxID within 2–12 hours and sends your confirmed Zoom / Cal.com scheduling link directly to your WhatsApp and email.",
    },
  },
  {
    q: {
      bn: "আমি দেশের বাইরে থেকে বুক করতে চাইলে কীভাবে পেমেন্ট করব?",
      en: "How can I book if I am outside Bangladesh?",
    },
    a: {
      bn: "পেমেন্ট মেথড হিসেবে 'Cal.com / Card (USD)' অথবা 'Bank Transfer' সিলেক্ট করে ফর্ম সাবমিট করুন। আমরা আপনাকে ইন্টারন্যাশনাল কার্ড পেমেন্ট / Cal.com লিংক ইমেইল ও WhatsApp-এ পাঠিয়ে দেব।",
      en: "Select 'Cal.com / Card (USD)' or 'Bank Transfer' and submit your booking. We will send you the international card checkout / Cal.com scheduling link via email and WhatsApp.",
    },
  },
];

export function MentorshipClient() {
  const { lang, profile, user } = useApp();
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLDivElement>(null);

  const [plans, setPlans] = useState<MentorshipPlan[]>(DEFAULT_PLANS);
  const [paymentInstructions, setPaymentInstructions] = useState<PaymentInstructions>(
    DEFAULT_PAYMENT_INSTRUCTIONS
  );
  const [loadingPlans, setLoadingPlans] = useState(true);

  // Form state
  const [selectedPlanSlug, setSelectedPlanSlug] = useState<string>("live-interview-cert");
  const [courseSlug, setCourseSlug] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [whatsappOrPhone, setWhatsappOrPhone] = useState<string>("");
  const [goalNote, setGoalNote] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bkash");
  const [trxId, setTrxId] = useState<string>("");
  const [senderNumber, setSenderNumber] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<MentorshipBooking | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Safely read query params (?plan=...&course=...)
  useEffect(() => {
    const qPlan = searchParams.get("plan");
    const qCourse = searchParams.get("course");
    if (qPlan) {
      setSelectedPlanSlug(qPlan);
    }
    if (qCourse) {
      setCourseSlug(qCourse);
    }
  }, [searchParams]);

  // Pre-fill user profile info once available
  useEffect(() => {
    if (!fullName && profile?.displayName && profile.displayName !== "Guest Learner") {
      setFullName(profile.displayName);
    }
    if (!email && user?.email) {
      setEmail(user.email);
    }
  }, [profile, user, fullName, email]);

  // Fetch live plans & payment instructions from /api/mentorship/book
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/mentorship/book", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled) return;
        if (Array.isArray(data.plans) && data.plans.length > 0) {
          const activePlans = data.plans
            .filter((p: MentorshipPlan) => p.isActive !== false)
            .sort((a: MentorshipPlan, b: MentorshipPlan) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
          if (activePlans.length > 0) {
            setPlans(activePlans);
          }
        }
        if (data.paymentInstructions && typeof data.paymentInstructions === "object") {
          setPaymentInstructions({
            bkash: normalizeInstruction(
              data.paymentInstructions.bkash,
              DEFAULT_PAYMENT_INSTRUCTIONS.bkash
            ),
            nagad: normalizeInstruction(
              data.paymentInstructions.nagad,
              DEFAULT_PAYMENT_INSTRUCTIONS.nagad
            ),
            bank: normalizeInstruction(
              data.paymentInstructions.bank,
              DEFAULT_PAYMENT_INSTRUCTIONS.bank
            ),
          });
        }
      } catch {
        // Keep built-in defaults silently
      } finally {
        if (!cancelled) setLoadingPlans(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedPlan = useMemo(() => {
    return (
      plans.find((p) => p.slug === selectedPlanSlug || p.id === selectedPlanSlug) ??
      plans[0] ??
      DEFAULT_PLANS[0]
    );
  }, [plans, selectedPlanSlug]);

  const isUsdMethod = paymentMethod === "sslcommerz";

  const handleSelectPlan = (slug: string) => {
    setSelectedPlanSlug(slug);
    setConfirmedBooking(null);
    setErrorMsg(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCopy = (text: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim() || !whatsappOrPhone.trim()) {
      setErrorMsg(
        lang === "bn"
          ? "অনুগ্রহ করে আপনার নাম, ইমেইল এবং WhatsApp / ফোন নম্বর পূরণ করুন।"
          : "Please enter your full name, email, and WhatsApp / phone number."
      );
      return;
    }

    if ((paymentMethod === "bkash" || paymentMethod === "nagad" || paymentMethod === "bank") && !trxId.trim()) {
      setErrorMsg(
        lang === "bn"
          ? "অনুগ্রহ করে পেমেন্ট TrxID / রেফারেন্স নম্বর দিন।"
          : "Please enter your payment TrxID / transaction reference."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        planId: selectedPlan.id,
        planSlug: selectedPlan.slug,
        courseSlug: courseSlug || null,
        fullName: fullName.trim(),
        email: email.trim(),
        whatsappOrPhone: whatsappOrPhone.trim(),
        goalNote: goalNote.trim(),
        paymentMethod,
        trxId: trxId.trim() || (paymentMethod === "sslcommerz" ? "CAL-CARD-PENDING" : ""),
        senderNumber: senderNumber.trim(),
        amountPaid: isUsdMethod ? selectedPlan.priceUsd : selectedPlan.priceBdt,
        currency: isUsdMethod ? "USD" : "BDT",
      };

      const res = await fetch("/api/mentorship/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Booking failed");
      }

      setConfirmedBooking(data.booking);
      setTrxId("");
      setSenderNumber("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === "bn"
            ? "বুকিং সাবমিট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।"
            : "Could not submit booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand)]">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "কোর্স ১০০% ফ্রি · মেন্টরশিপ ও প্রো সিল ঐচ্ছিক"
                  : "100% Free Courses · Optional 1-on-1 Mentorship & Gold Seal"}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {lang === "bn"
                ? "১-অন-১ ইঞ্জিনিয়ারিং মেন্টরশিপ ও লাইভ জুম সার্টিফিকেশন"
                : "1-on-1 Engineering Mentorship & Live Zoom Certification"}
            </h1>

            <p className="text-[15.5px] leading-relaxed text-[var(--text-muted)]">
              {lang === "bn"
                ? "সিনিয়র ইঞ্জিনিয়ারের সাথে সরাসরি রোডম্যাপ অডিট, কোড/PR রিভিউ, অথবা লাইভ জুম টেকনিক্যাল ইন্টারভিউ দিয়ে অর্জন করুন রিক্রুটার-ভেরিফায়েড গোল্ড সিল সার্টিফিকেট।"
                : "Get direct roadmap audits, hands-on code & PR reviews, or earn a recruiter-verifiable Gold Seal certificate through a live proctored Zoom technical interview."}
            </p>

            <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand)]" />
                {lang === "bn" ? "bKash / Nagad ০% গেটওয়ে ফি" : "0% Gateway Fee via bKash / Nagad"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1">
                <Video className="h-3.5 w-3.5 text-[var(--brand)]" />
                {lang === "bn" ? "সরাসরি Zoom / Cal.com সেশন" : "Live Zoom / Cal.com Sessions"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1">
                <BadgeCheck className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                {lang === "bn" ? "পাবলিক /verify/[code] + Open Badges 3.0" : "Public /verify/[code] + Open Badges 3.0"}
              </span>
            </div>
          </div>

          <div className="shrink-0 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-5 lg:w-72">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
              {lang === "bn" ? "ফ্রি সার্টিফিকেট খুঁজছেন?" : "Looking for Free Certification?"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {lang === "bn"
                ? "যেকোনো কোর্সের ≥৮০% লেসন শেষ করে আমাদের অ্যান্টি-চিট অনলাইন এক্সাম পাস করলেই ফ্রি ভেরিফায়েড সার্টিফিকেট পাবেন।"
                : "Complete ≥80% of any course and pass the online anti-cheat MCQ exam to earn a Free Verified Certificate automatically."}
            </p>
            <Link
              href="/courses"
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded border border-[var(--brand)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--brand)] transition hover:bg-[var(--brand)] hover:text-[var(--on-brand)]"
            >
              <span>{lang === "bn" ? "ফ্রি কোর্স ও এক্সাম দেখুন" : "Browse Free Courses & Exams"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Plan Cards */}
      <section className="mt-10">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)]">
              {lang === "bn" ? "আপনার জন্য সঠিক প্রোগ্রামটি বেছে নিন" : "Choose Your Program"}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {lang === "bn"
                ? "যেকোনো প্ল্যান সিলেক্ট করে নিচের ফর্মে bKash, Nagad, Bank বা Cal.com দিয়ে বুক করুন।"
                : "Select any plan below to pre-fill the booking form with bKash, Nagad, Bank, or Card/Cal.com."}
            </p>
          </div>
          {loadingPlans && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              {lang === "bn" ? "প্ল্যান লোড হচ্ছে..." : "Syncing plans..."}
            </span>
          )}
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => {
            const isSelected = selectedPlan.id === plan.id || selectedPlan.slug === plan.slug;
            const isGoldCert = plan.planType === "live_interview_cert";

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-xl border p-6 transition ${
                  isSelected
                    ? "border-[var(--brand)] bg-[var(--surface)] ring-2 ring-[var(--brand)]/20"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand)]/60"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      isGoldCert
                        ? "bg-amber-500/15 text-[var(--accent-amber)]"
                        : "bg-[var(--brand-soft)] text-[var(--brand)]"
                    }`}
                  >
                    {isGoldCert ? (
                      <Award className="h-3.5 w-3.5" />
                    ) : (
                      <Users className="h-3.5 w-3.5" />
                    )}
                    {isGoldCert
                      ? lang === "bn"
                        ? "গোল্ড সিল সার্টিফিকেট"
                        : "Gold Seal Certificate"
                      : lang === "bn"
                        ? "১-অন-১ মেন্টরশিপ"
                        : "1-on-1 Mentorship"}
                  </span>

                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {renderBi(plan.durationLabel, lang)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text)]">{renderBi(plan.title, lang)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {renderBi(plan.description, lang)}
                </p>

                <div className="mt-5 flex items-baseline gap-2 border-y border-[var(--border-subtle)] py-4">
                  <span className="font-mono-code text-2xl font-bold text-[var(--text)]">
                    ৳{plan.priceBdt.toLocaleString()}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    / ${plan.priceUsd} USD
                  </span>
                </div>

                <ul className="mt-4 flex-1 space-y-2.5 text-sm text-[var(--text)]">
                  {(Array.isArray(plan.features) ? plan.features : []).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" />
                      <span>{renderBi(feat, lang)}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.slug)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                    isSelected
                      ? "bg-[var(--brand)] text-[var(--on-brand)] hover:bg-[var(--brand-hover)]"
                      : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="h-4 w-4" />
                      {lang === "bn" ? "সিলেক্টেড — নিচে বুক করুন" : "Selected — Complete Booking"}
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      {lang === "bn" ? "এই প্ল্যানটি বেছে নিন" : "Select This Plan"}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hybrid Booking & Payment Form */}
      <section ref={formRef} id="booking-form" className="mt-12 scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Form Column */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <h2 className="text-xl font-bold text-[var(--text)]">
                  {lang === "bn" ? "বুকিং ও পেমেন্ট ফর্ম" : "Booking & Payment Form"}
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "পেমেন্ট করে TrxID সাবমিট করুন — ভেরিফিকেশনের পর Zoom / Cal.com লিংক পাবেন।"
                    : "Complete payment and submit your TrxID — we verify and send your Zoom / Cal.com link."}
                </p>
              </div>
              <span className="rounded bg-[var(--brand-soft)] px-2.5 py-1 font-mono-code text-xs font-bold text-[var(--brand)]">
                {isUsdMethod
                  ? `$${selectedPlan.priceUsd} USD`
                  : `৳${selectedPlan.priceBdt.toLocaleString()} BDT`}
              </span>
            </div>

            {confirmedBooking ? (
              <div className="space-y-5 rounded-lg border border-[var(--brand)] bg-[var(--brand-soft)]/50 p-6">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)]">
                    <Ticket className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-amber)]">
                      <CalendarClock className="h-3 w-3" />
                      {lang === "bn" ? "Pending Verification (ভেরিফিকেশন পেন্ডিং)" : "Pending Verification"}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[var(--text)]">
                      {lang === "bn"
                        ? "আপনার বুকিং রিকোয়েস্ট সফলভাবে গৃহীত হয়েছে!"
                        : "Your booking ticket has been received!"}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      {lang === "bn"
                        ? "আমরা আপনার TrxID যাচাই করে ২–১২ ঘণ্টার মধ্যে WhatsApp ও ইমেইলে Zoom / Cal.com লিংক পাঠিয়ে দেব।"
                        : "Our team will verify your TrxID within 2–12 hours and send your Zoom / Cal.com link to your WhatsApp & email."}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {lang === "bn" ? "টিকিট আইডি" : "Ticket ID"}
                    </span>
                    <p className="font-mono-code font-bold text-[var(--text)]">
                      {confirmedBooking.id}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {lang === "bn" ? "সিলেক্টেড প্ল্যান" : "Selected Plan"}
                    </span>
                    <p className="font-semibold text-[var(--text)]">
                      {renderBi(selectedPlan.title, lang)}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {lang === "bn" ? "পেমেন্ট মেথড ও TrxID" : "Method & TrxID"}
                    </span>
                    <p className="font-mono-code font-semibold text-[var(--text)]">
                      {confirmedBooking.paymentMethod.toUpperCase()} · {confirmedBooking.trxId}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {lang === "bn" ? "পরিমাণ" : "Amount"}
                    </span>
                    <p className="font-mono-code font-bold text-[var(--brand)]">
                      {confirmedBooking.currency === "USD"
                        ? `$${confirmedBooking.amountPaid} USD`
                        : `৳${confirmedBooking.amountPaid.toLocaleString()} BDT`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--brand)] cursor-pointer"
                  >
                    {lang === "bn" ? "আরেকটি বুকিং করুন" : "Submit Another Booking"}
                  </button>
                  <Link
                    href="/courses"
                    className="rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
                  >
                    {lang === "bn" ? "কোর্সে ফিরে যান" : "Continue Learning"}
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
                    {errorMsg}
                  </div>
                )}

                {/* Plan & Optional Course */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                      {lang === "bn" ? "প্রোগ্রাম / প্ল্যান *" : "Program / Plan *"}
                    </label>
                    <select
                      value={selectedPlan.slug}
                      onChange={(e) => setSelectedPlanSlug(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                    >
                      {plans.map((p) => (
                        <option key={p.id} value={p.slug}>
                          {renderBi(p.title, lang)} (৳{p.priceBdt} / ${p.priceUsd})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                      {lang === "bn"
                        ? "সংশ্লিষ্ট কোর্স (ঐচ্ছিক / প্রো সার্টিফিকেটের জন্য)"
                        : "Target Course (Optional / For Pro Cert)"}
                    </label>
                    <select
                      value={courseSlug}
                      onChange={(e) => setCourseSlug(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                    >
                      <option value="">
                        {lang === "bn" ? "— সাধারণ ক্যারিয়ার / নির্দিষ্ট নয় —" : "— General / Not course-specific —"}
                      </option>
                      {COURSES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.title[lang]} ({c.slug})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Personal Details */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                      {lang === "bn" ? "আপনার পূর্ণ নাম *" : "Full Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === "bn" ? "যেমন: রাফিউল ইসলাম" : "e.g. Rafiul Islam"}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                      {lang === "bn" ? "ইমেইল *" : "Email *"}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                      {lang === "bn" ? "WhatsApp / ফোন নম্বর *" : "WhatsApp / Phone *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsappOrPhone}
                      onChange={(e) => setWhatsappOrPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Goal Note */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                    {lang === "bn"
                      ? "আপনার লক্ষ্য / কোন বিষয়ে সাহায্য চান"
                      : "Your Goal / What You Want to Cover"}
                  </label>
                  <textarea
                    rows={3}
                    value={goalNote}
                    onChange={(e) => setGoalNote(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "আপনার বর্তমান এক্সপেরিয়েন্স, GitHub লিংক, বা যে টপিক/সার্টিফিকেট নিয়ে জুম কল করতে চান তা লিখুন..."
                        : "Share your current level, GitHub URL, or the topics / certificate exam you want to focus on..."
                    }
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                  />
                </div>

                {/* Payment Method Picker */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[var(--text)]">
                    {lang === "bn" ? "পেমেন্ট মেথড নির্বাচন করুন *" : "Choose Payment Method *"}
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {(
                      [
                        { id: "bkash", label: "bKash", sub: "BDT", icon: Smartphone },
                        { id: "nagad", label: "Nagad", sub: "BDT", icon: Phone },
                        { id: "bank", label: lang === "bn" ? "ব্যাংক ট্রান্সফার" : "Bank Transfer", sub: "BDT", icon: Building2 },
                        { id: "sslcommerz", label: "Cal.com / Card", sub: "USD", icon: CreditCard },
                      ] as const
                    ).map((m) => {
                      const Icon = m.icon;
                      const active = paymentMethod === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id)}
                          className={`flex flex-col items-start rounded-lg border p-3 text-left transition cursor-pointer ${
                            active
                              ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                              : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--brand)]/60"
                          }`}
                        >
                          <Icon className="mb-1.5 h-4 w-4" />
                          <span className="text-xs font-bold">{m.label}</span>
                          <span className="text-[11px] opacity-75">{m.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Payment Instructions Box */}
                {(() => {
                  const activeInst =
                    paymentMethod === "bkash"
                      ? paymentInstructions.bkash
                      : paymentMethod === "nagad"
                        ? paymentInstructions.nagad
                        : paymentMethod === "bank"
                          ? paymentInstructions.bank
                          : null;

                  return (
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                            {activeInst
                              ? activeInst.label
                              : lang === "bn"
                                ? "Cal.com / ইন্টারন্যাশনাল কার্ড"
                                : "Cal.com / International Card"}
                          </p>
                          {activeInst ? (
                            <>
                              <p className="font-mono-code text-sm font-bold text-[var(--text)]">
                                {activeInst.number}
                              </p>
                              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                                {lang === "bn" ? activeInst.noteBn : activeInst.noteEn}
                              </p>
                            </>
                          ) : (
                            <p className="text-sm text-[var(--text)]">
                              {selectedPlan.calLink
                                ? lang === "bn"
                                  ? `সরাসরি Cal.com লিংকে স্লট বুক করুন অথবা নিচে ফর্ম সাবমিট করুন: ${selectedPlan.calLink}`
                                  : `Book directly via Cal.com or submit this form for a card payment link: ${selectedPlan.calLink}`
                                : lang === "bn"
                                  ? `ফর্মটি সাবমিট করলে আমরা আপনাকে $${selectedPlan.priceUsd} USD কার্ড পেমেন্ট ও Cal.com লিংক ইমেইল/WhatsApp-এ পাঠাব।`
                                  : `Submit this form and we will send your $${selectedPlan.priceUsd} USD card checkout & Cal.com scheduling link via email & WhatsApp.`}
                            </p>
                          )}
                        </div>
                        {activeInst && (
                          <button
                            type="button"
                            onClick={() => handleCopy(activeInst.number, paymentMethod)}
                            className="inline-flex shrink-0 items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                          >
                            {copiedKey === paymentMethod ? (
                              <Check className="h-3.5 w-3.5 text-[var(--brand)]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            <span>
                              {copiedKey === paymentMethod
                                ? lang === "bn"
                                  ? "কপিড"
                                  : "Copied"
                                : lang === "bn"
                                  ? "নম্বর কপি"
                                  : "Copy"}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* TrxID & Sender Number */}
                {paymentMethod !== "sslcommerz" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                        {lang === "bn" ? "TrxID / ট্রানজেকশন আইডি *" : "TrxID / Transaction Reference *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        placeholder="e.g. BKS8A92KLM"
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 font-mono-code text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                        {lang === "bn" ? "প্রেরকের নম্বর (যে নম্বর থেকে পাঠিয়েছেন)" : "Sender Number (Paid From)"}
                      </label>
                      <input
                        type="text"
                        value={senderNumber}
                        onChange={(e) => setSenderNumber(e.target.value)}
                        placeholder="017XX-XXXXXX"
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 font-mono-code text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-3 text-sm font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {lang === "bn" ? "সাবমিট হচ্ছে..." : "Submitting Booking..."}
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      {lang === "bn"
                        ? `বুকিং কনফার্ম করুন (${isUsdMethod ? `$${selectedPlan.priceUsd}` : `৳${selectedPlan.priceBdt.toLocaleString()}`})`
                        : `Submit Booking (${isUsdMethod ? `$${selectedPlan.priceUsd} USD` : `৳${selectedPlan.priceBdt.toLocaleString()} BDT`})`}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Summary Sidebar */}
          <aside className="space-y-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                {lang === "bn" ? "বুকিং সামারি" : "Booking Summary"}
              </p>
              <h3 className="mt-2 text-base font-bold text-[var(--text)]">
                {renderBi(selectedPlan.title, lang)}
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {renderBi(selectedPlan.durationLabel, lang)}
              </p>

              <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">
                    {lang === "bn" ? "ফি (BDT)" : "Fee (BDT)"}
                  </span>
                  <span className="font-mono-code font-bold text-[var(--text)]">
                    ৳{selectedPlan.priceBdt.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">
                    {lang === "bn" ? "ফি (International)" : "Fee (International)"}
                  </span>
                  <span className="font-mono-code font-semibold text-[var(--text-muted)]">
                    ${selectedPlan.priceUsd} USD
                  </span>
                </div>
                {courseSlug && (
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">
                      {lang === "bn" ? "কোর্স" : "Course"}
                    </span>
                    <span className="font-mono-code text-xs font-semibold text-[var(--brand)]">
                      {courseSlug}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-alt)] p-3 text-xs leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "প্রতিটি বুকিং ম্যানুয়ালি ভেরিফাই করা হয়। কোনো কারণে সেশন নেওয়া সম্ভব না হলে ১০০% রিফান্ড গ্যারান্টি।"
                  : "Every booking is verified manually. 100% refund guarantee if we cannot schedule a mutually convenient slot."}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h4 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                <ShieldCheck className="h-4 w-4 text-[var(--brand)]" />
                {lang === "bn" ? "কীভাবে প্রক্রিয়াটি কাজ করে?" : "How It Works"}
              </h4>
              <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                <li className="flex gap-2">
                  <span className="font-mono-code font-bold text-[var(--brand)]">01.</span>
                  <span>
                    {lang === "bn"
                      ? "প্ল্যান সিলেক্ট করে bKash/Nagad-এ পেমেন্ট করুন ও TrxID সাবমিট করুন।"
                      : "Pick your plan, complete payment via bKash/Nagad/Bank, and submit your TrxID."}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-mono-code font-bold text-[var(--brand)]">02.</span>
                  <span>
                    {lang === "bn"
                      ? "২–১২ ঘণ্টার মধ্যে অ্যাডমিন ভেরিফাই করে Zoom / Cal.com লিংক পাঠাবেন।"
                      : "Within 2–12 hours, our admin verifies payment and sends your Zoom / Cal.com link."}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-mono-code font-bold text-[var(--brand)]">03.</span>
                  <span>
                    {lang === "bn"
                      ? "লাইভ সেশন বা ইন্টারভিউ শেষে অ্যাকশন নোট বা গোল্ড সিল সার্টিফিকেট বুঝে নিন!"
                      : "Complete your live session or interview and receive your notes or Gold Seal certificate!"}
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mt-14">
        <div className="mb-5 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[var(--brand)]" />
          <h2 className="text-2xl font-bold text-[var(--text)]">
            {lang === "bn" ? "সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)" : "Frequently Asked Questions"}
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[var(--text)] transition hover:text-[var(--brand)] cursor-pointer"
                >
                  <span>{item.q[lang]}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.a[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
