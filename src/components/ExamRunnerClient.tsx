"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Flag,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Unlock,
  Video,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCourseLessonSlugs, getResumeLessonSlug } from "@/data/courses";
import { supabase } from "@/lib/supabase";
import type { CourseDef } from "@/types/content";
import type {
  ExamStartRequest,
  ExamStartResponse,
  ExamSubmitRequest,
  ExamSubmitResponse,
} from "@/types/certification";
import { CertificateCard } from "./CertificateCard";
import { RichText } from "./RichText";

interface ExamRunnerClientProps {
  course: CourseDef;
}

type ExamPhase = "briefing" | "active" | "result";

function seenStorageKey(courseSlug: string): string {
  return `learncs_exam_seen_${courseSlug}`;
}

function readSeenIds(courseSlug: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(seenStorageKey(courseSlug));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

function appendSeenIds(courseSlug: string, newIds: string[]) {
  if (typeof window === "undefined" || newIds.length === 0) return;
  try {
    const prev = readSeenIds(courseSlug);
    const merged = Array.from(new Set([...prev, ...newIds])).slice(-300);
    window.localStorage.setItem(seenStorageKey(courseSlug), JSON.stringify(merged));
  } catch {
    // Ignore storage quota errors
  }
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Proceed as guest
    }
  }
  return headers;
}

function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

export function ExamRunnerClient({ course }: ExamRunnerClientProps) {
  const { lang, lessonStatus, mounted, profile, user } = useApp();

  const allCourseSlugs = useMemo(() => getCourseLessonSlugs(course), [course]);
  const effectiveStatus = useMemo(
    () => (mounted ? lessonStatus : {}),
    [mounted, lessonStatus],
  );
  const doneCount = useMemo(
    () => allCourseSlugs.filter((s) => effectiveStatus[s] === "done").length,
    [allCourseSlugs, effectiveStatus],
  );
  const totalCount = allCourseSlugs.length;
  const completionPct =
    totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const meetsGate = completionPct >= 80;
  const resumeSlug = useMemo(
    () =>
      getResumeLessonSlug(course, effectiveStatus) ?? allCourseSlugs[0] ?? "",
    [course, effectiveStatus, allCourseSlugs],
  );

  // Briefing state
  const [phase, setPhase] = useState<ExamPhase>("briefing");
  const [recipientName, setRecipientName] = useState<string>("");
  const [demoBypass, setDemoBypass] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Active exam state
  const [session, setSession] = useState<ExamStartResponse | null>(null);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [tabSwitchCount, setTabSwitchCount] = useState<number>(0);
  const [tabWarningVisible, setTabWarningVisible] = useState<boolean>(false);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);

  // Result state
  const [result, setResult] = useState<ExamSubmitResponse | null>(null);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | "correct">("all");

  const lastBlurTsRef = useRef<number>(0);
  const autoSubmittedRef = useRef<boolean>(false);

  // Pre-fill recipient name from profile / Supabase user
  useEffect(() => {
    if (!mounted || recipientName) return;
    const metaName =
      typeof user?.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name
        : typeof user?.user_metadata?.name === "string"
          ? user.user_metadata.name
          : "";
    const fallbackName =
      metaName ||
      (profile.displayName && profile.displayName !== "Guest Learner"
        ? profile.displayName
        : "");
    if (fallbackName) {
      setRecipientName(fallbackName);
    }
  }, [mounted, profile.displayName, user, recipientName]);

  const handleSubmitExam = useCallback(async () => {
    if (!session || submitting) return;
    setSubmitting(true);
    setConfirmSubmitOpen(false);
    setErrorMsg(null);

    try {
      const headers = await getAuthHeaders();
      const payload: ExamSubmitRequest = {
        attemptId: session.attemptId,
        answers,
        tabSwitchCount,
        recipientName: recipientName.trim() || profile.displayName || "LearnCS Learner",
      };

      const res = await fetch("/api/exams/submit", {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data?.error ||
            (lang === "bn"
              ? "এক্সাম সাবমিট করতে সমস্যা হয়েছে। আবার চেষ্টা করো।"
              : "Failed to submit exam. Please try again."),
        );
        setSubmitting(false);
        return;
      }

      setResult(data as ExamSubmitResponse);
      setPhase("result");
      setReviewFilter("all");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch {
      setErrorMsg(
        lang === "bn"
          ? "নেটওয়ার্ক ত্রুটি হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করো।"
          : "Network error while submitting exam. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }, [session, submitting, answers, tabSwitchCount, recipientName, profile.displayName, lang]);

  // Countdown timer during active exam
  useEffect(() => {
    if (phase !== "active" || !session) return;

    const expiresMs = new Date(session.expiresAt).getTime();
    const tick = () => {
      const diffSec = Math.max(0, Math.floor((expiresMs - Date.now()) / 1000));
      setRemainingSeconds(diffSec);
      if (diffSec <= 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void handleSubmitExam();
      }
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [phase, session, handleSubmitExam]);

  // Anti-cheat tab-switch & window-blur tracker
  useEffect(() => {
    if (phase !== "active") return;

    const recordSwitch = () => {
      const now = Date.now();
      if (now - lastBlurTsRef.current < 1200) return;
      lastBlurTsRef.current = now;
      setTabSwitchCount((c) => c + 1);
      setTabWarningVisible(true);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        recordSwitch();
      }
    };

    const onBlur = () => {
      recordSwitch();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onBlur);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onBlur);
    };
  }, [phase]);

  const handleStartExam = async () => {
    setLoading(true);
    setErrorMsg(null);
    autoSubmittedRef.current = false;

    try {
      const headers = await getAuthHeaders();
      const previousSeenIds = readSeenIds(course.slug);
      const payload: ExamStartRequest = {
        courseSlug: course.slug,
        completedLessonCount: doneCount,
        totalLessonCount: totalCount,
        recipientName: recipientName.trim() || profile.displayName || "LearnCS Learner",
        previousSeenIds,
        demoBypass: !meetsGate ? demoBypass : false,
      };

      const res = await fetch("/api/exams/start", {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(
          data?.error ||
            (lang === "bn"
              ? "এক্সাম শুরু করা যায়নি।"
              : "Could not start the exam."),
        );
        setLoading(false);
        return;
      }

      const started = data as ExamStartResponse;
      appendSeenIds(
        course.slug,
        started.questions.map((q) => q.id),
      );

      setSession(started);
      setCurrentIdx(0);
      setAnswers({});
      setFlaggedIds(new Set());
      setTabSwitchCount(0);
      setTabWarningVisible(false);
      setResult(null);
      setPhase("active");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch {
      setErrorMsg(
        lang === "bn"
          ? "সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। আবার চেষ্টা করো।"
          : "Unable to connect to the exam server. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = session?.questions.length ?? 0;
  const currentQuestion = session?.questions[currentIdx] ?? null;

  const filteredReview = useMemo(() => {
    if (!result) return [];
    if (reviewFilter === "wrong") return result.review.filter((r) => !r.isCorrect);
    if (reviewFilter === "correct") return result.review.filter((r) => r.isCorrect);
    return result.review;
  }, [result, reviewFilter]);

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Breadcrumb */}
      <nav
        aria-label={lang === "bn" ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
        className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--text-muted)]"
      >
        <Link
          href="/courses"
          className="font-medium transition hover:text-[var(--brand)]"
        >
          {lang === "bn" ? "কোর্সসমূহ" : "Courses"}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        <Link
          href={`/courses/${course.slug}`}
          className="font-medium transition hover:text-[var(--brand)]"
        >
          {lang === "bn" ? course.title.bn : course.shortTitle}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        <span className="font-semibold text-[var(--text)]">
          {lang === "bn" ? "চূড়ান্ত পরীক্ষা ও সার্টিফিকেশন" : "Final Exam & Certification"}
        </span>
      </nav>

      {/* Error Alert */}
      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-[14px] text-rose-800 dark:text-rose-200"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <div className="space-y-1">
            <div className="font-semibold">
              {lang === "bn" ? "এক্সাম ত্রুটি" : "Exam Notice"}
            </div>
            <p className="leading-relaxed">{errorMsg}</p>
          </div>
        </div>
      )}

      {/* ==================== PHASE 1: BRIEFING ==================== */}
      {phase === "briefing" && (
        <div className="space-y-6">
          <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)]/12 px-3 py-1 text-xs font-bold text-[var(--brand)]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === "bn"
                  ? "সার্ভার-ভেরিফায়েড ফ্রি সার্টিফিকেশন এক্সাম"
                  : "Server-Verified Free Certification Exam"}
              </span>
              <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
                {course.shortTitle}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text)]">
                {lang === "bn"
                  ? `${course.title.bn} — ফাইনাল এক্সাম`
                  : `${course.title.en} — Final Exam`}
              </h1>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "প্রতিটি অ্যাটেম্পটে সার্ভার থেকে নতুন র‍্যান্ডম অ-পুনরাবৃত্ত প্রশ্ন ও শাফল করা অপশন পাঠানো হয়। পাস করলেই তাৎক্ষণিক QR ভেরিফায়েড সার্টিফিকেট ও Open Badges 3.0 ক্রেডেনশিয়াল পাবে।"
                  : "Each attempt draws randomized, non-repeating questions with server-shuffled options. Pass to earn an instant QR-verified certificate and Open Badges 3.0 credential."}
              </p>
            </div>

            {/* Course Progress Gate */}
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                meetsGate
                  ? "border-emerald-500/40 bg-emerald-500/[0.06]"
                  : "border-amber-500/40 bg-amber-500/[0.06]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[14.5px] font-bold text-[var(--text)]">
                  {meetsGate ? (
                    <Unlock className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Lock className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400" />
                  )}
                  <span>
                    {lang === "bn"
                      ? "কোর্স কমপ্লিশন গেট (ন্যূনতম ৮০%)"
                      : "Course Completion Gate (Minimum 80%)"}
                  </span>
                </div>
                <span className="font-mono-code text-sm font-bold tabular-nums text-[var(--text)]">
                  {doneCount}/{totalCount} ({completionPct}%)
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    meetsGate ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                  style={{ width: `${Math.min(100, completionPct)}%` }}
                />
              </div>

              {meetsGate ? (
                <p className="text-[13.5px] text-emerald-800 dark:text-emerald-300">
                  {lang === "bn"
                    ? "অভিনন্দন! তুমি ৮০%+ লেসন সম্পন্ন করেছো এবং ফাইনাল এক্সাম দেওয়ার জন্য সম্পূর্ণ প্রস্তুত।"
                    : "Great job! You have completed 80%+ of the course lessons and unlocked the final exam."}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-[13.5px] text-[var(--text-muted)]">
                    {lang === "bn"
                      ? `এক্সাম আনলক করতে কমপক্ষে ৮০% লেসন সম্পন্ন করা প্রয়োজন। তোমার এখনও ${Math.max(0, Math.ceil(totalCount * 0.8) - doneCount)}টি লেসন বাকি আছে।`
                      : `Complete at least 80% of lessons to unlock the official exam. You have ${Math.max(0, Math.ceil(totalCount * 0.8) - doneCount)} lessons remaining.`}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {resumeSlug && (
                      <Link
                        href={`/lessons/${resumeSlug}?course=${course.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-[13px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>
                          {lang === "bn" ? "অসমাপ্ত লেসনে ফিরে যাও" : "Resume Unfinished Lessons"}
                        </span>
                      </Link>
                    )}

                    <label className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[12.5px] font-medium text-[var(--text)] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={demoBypass}
                        onChange={(e) => setDemoBypass(e.target.checked)}
                        className="h-4 w-4 accent-[var(--brand)] cursor-pointer"
                      />
                      <span>
                        {lang === "bn"
                          ? "প্র্যাকটিস / ডেমো আনলক (গেস্ট বা অ্যাডমিন প্রিভিউ)"
                          : "Practice / Demo Unlock (Guest or Admin Preview)"}
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Exam Rules Grid */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/55 p-4 space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {lang === "bn" ? "প্রশ্ন সংখ্যা" : "Questions"}
                </div>
                <div className="text-lg font-bold text-[var(--text)]">
                  {lang === "bn" ? "৩০–৪০ র‍্যান্ডম MCQ" : "30–40 Random MCQs"}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {lang === "bn" ? "অ-পুনরাবৃত্ত প্রশ্ন পুল" : "Non-repeating pool"}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/55 p-4 space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {lang === "bn" ? "পাস মার্ক ও সময়" : "Pass & Timer"}
                </div>
                <div className="text-lg font-bold text-[var(--text)]">
                  {lang === "bn" ? "≥৭৫% · ৩৫ মিনিট" : "≥75% · 35 Minutes"}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {lang === "bn" ? "সার্ভার-নিয়ন্ত্রিত টাইমার" : "Server-enforced timer"}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/55 p-4 space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {lang === "bn" ? "অ্যান্টি-চিট গার্ড" : "Anti-Cheat Guard"}
                </div>
                <div className="text-lg font-bold text-[var(--text)]">
                  {lang === "bn" ? "ট্যাব-সুইচ ট্র্যাকিং" : "Tab-Switch Tracking"}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {lang === "bn" ? "সর্বোচ্চ ৫ বার ওয়ার্নিং" : "Max 5 warnings allowed"}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/55 p-4 space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {lang === "bn" ? "রি-টেক কুলডাউন" : "Retake Cooldown"}
                </div>
                <div className="text-lg font-bold text-[var(--text)]">
                  {lang === "bn" ? "১২ ঘণ্টা" : "12 Hours"}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {lang === "bn" ? "পাস করলে ইনস্ট্যান্ট সার্টিফিকেট" : "Instant cert on pass"}
                </div>
              </div>
            </div>

            {/* Recipient Name + Start Button */}
            <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="w-full sm:max-w-sm space-y-1.5">
                <label
                  htmlFor="exam-recipient-name"
                  className="block text-[13px] font-semibold text-[var(--text)]"
                >
                  {lang === "bn"
                    ? "সার্টিফিকেটে যে নাম প্রিন্ট হবে"
                    : "Full Name for Your Certificate"}
                </label>
                <input
                  id="exam-recipient-name"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder={lang === "bn" ? "তোমার পূর্ণ নাম লেখো..." : "Enter your full name..."}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] text-[var(--text)] outline-none transition focus:border-[var(--brand)]"
                />
              </div>

              <button
                type="button"
                disabled={loading || (!meetsGate && !demoBypass)}
                onClick={handleStartExam}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-6 py-3 text-[15px] font-bold text-[var(--on-brand)] shadow-sm transition hover:bg-[var(--brand-hover)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>{lang === "bn" ? "প্রশ্ন তৈরি হচ্ছে..." : "Preparing Exam..."}</span>
                  </>
                ) : (
                  <>
                    <Award className="h-4.5 w-4.5" />
                    <span>{lang === "bn" ? "এক্সাম শুরু করো" : "Start Final Exam"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </header>

          {/* Paid Live Zoom Gold Certificate Info Card */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500/[0.09] via-[var(--surface)] to-amber-500/[0.04] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                {lang === "bn"
                  ? "টিয়ার ২ · গোল্ড সিল সার্টিফিকেশন"
                  : "TIER 2 · GOLD SEAL CERTIFICATION"}
              </div>
              <h2 className="text-lg font-bold text-[var(--text)]">
                {lang === "bn"
                  ? "নিয়োগদাতাদের কাছে আরও বিশ্বাসযোগ্য হতে চাও? লাইভ জুম ইন্টারভিউ গোল্ড সিল নাও!"
                  : "Want Stronger Employer Credibility? Book the Live Zoom Interview Gold Seal"}
              </h2>
              <p className="text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "ফ্রি অনলাইন এক্সামের পাশাপাশি ৩০ মিনিটের লাইভ টেকনিক্যাল ইন্টারভিউ দিলে পাবে গোল্ড সিল সার্টিফিকেট ও ইন্টারভিউয়ারের ভেরিফায়েড ফিডব্যাক নোট।"
                  : "Pair your exam with a 30-minute live Zoom technical interview to earn the Gold Seal credential with verified interviewer feedback."}
              </p>
            </div>
            <Link
              href={`/mentorship?plan=live-interview-cert&course=${encodeURIComponent(course.slug)}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-amber-500 dark:bg-amber-500 dark:text-slate-950"
            >
              <Video className="h-4 w-4" />
              <span>{lang === "bn" ? "গোল্ড সিল বুক করো" : "Book Gold Seal"}</span>
            </Link>
          </div>
        </div>
      )}

      {/* ==================== PHASE 2: ACTIVE EXAM ==================== */}
      {phase === "active" && session && currentQuestion && (
        <div className="space-y-5">
          {/* Sticky Top Exam HUD */}
          <div className="sticky top-[64px] z-30 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3 shadow-sm backdrop-blur">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono-code text-sm font-bold tabular-nums ${
                  remainingSeconds <= 120
                    ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                    : remainingSeconds <= 300
                      ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                      : "bg-[var(--surface-alt)] text-[var(--text)]"
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>{formatSeconds(remainingSeconds)}</span>
              </div>

              <div className="text-[13px] font-semibold text-[var(--text-muted)] tabular-nums">
                {lang === "bn"
                  ? `উত্তর দেওয়া হয়েছে: ${answeredCount}/${totalQuestions}`
                  : `Answered: ${answeredCount}/${totalQuestions}`}
              </div>

              <div
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums ${
                  tabSwitchCount >= session.maxTabSwitches
                    ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                    : tabSwitchCount > 0
                      ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                      : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>
                  {lang === "bn"
                    ? `ট্যাব সুইচ: ${tabSwitchCount}/${session.maxTabSwitches}`
                    : `Tab Switches: ${tabSwitchCount}/${session.maxTabSwitches}`}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                if (answeredCount < totalQuestions) {
                  setConfirmSubmitOpen(true);
                } else {
                  void handleSubmitExam();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-[13.5px] font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] disabled:opacity-50 cursor-pointer"
            >
              <span>
                {submitting
                  ? lang === "bn"
                    ? "সাবমিট হচ্ছে..."
                    : "Submitting..."
                  : lang === "bn"
                    ? "এক্সাম সাবমিট করো"
                    : "Submit Exam"}
              </span>
            </button>
          </div>

          {/* Tab-Switch Warning Banner */}
          {tabWarningVisible && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/50 bg-amber-500/12 px-4 py-3 text-[13.5px] text-amber-900 dark:text-amber-200">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  {lang === "bn"
                    ? `সতর্কতা: এক্সাম চলাকালীন অন্য ট্যাব বা উইন্ডোতে যাওয়া রেকর্ড হয়েছে (${tabSwitchCount}/${session.maxTabSwitches})। অতিরিক্ত ট্যাব সুইচ হলে অ্যাটেম্পট ফ্ল্যাগ হতে পারে।`
                    : `Warning: Tab or window switch detected (${tabSwitchCount}/${session.maxTabSwitches}). Excessive switching may flag this attempt.`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTabWarningVisible(false)}
                className="shrink-0 rounded-md px-2 py-1 text-xs font-bold hover:bg-amber-500/20 cursor-pointer"
              >
                {lang === "bn" ? "বুঝেছি" : "Dismiss"}
              </button>
            </div>
          )}

          {/* Confirm Submit Modal (Inline Card) */}
          {confirmSubmitOpen && (
            <div className="rounded-xl border-2 border-[var(--brand)] bg-[var(--surface)] p-5 shadow-md space-y-3">
              <div className="text-[15px] font-bold text-[var(--text)]">
                {lang === "bn"
                  ? `তুমি এখনো ${totalQuestions - answeredCount}টি প্রশ্নের উত্তর দাওনি। তবুও কি সাবমিট করবে?`
                  : `You still have ${totalQuestions - answeredCount} unanswered questions. Submit anyway?`}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleSubmitExam()}
                  className="rounded-lg bg-[var(--brand)] px-4 py-2 text-[13.5px] font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
                >
                  {lang === "bn" ? "হ্যাঁ, এখনই সাবমিট করো" : "Yes, Submit Now"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-[13.5px] font-semibold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
                >
                  {lang === "bn" ? "ফিরে গিয়ে উত্তর দাও" : "Go Back & Review"}
                </button>
              </div>
            </div>
          )}

          {/* Main 2-Column Exam Workspace */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
            {/* Question Card (copy-protected) */}
            <section
              onCopy={(e) => e.preventDefault()}
              onCut={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              className="select-none rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[var(--brand)]/12 px-2.5 py-0.5 font-mono-code text-xs font-bold text-[var(--brand)]">
                    Q{currentIdx + 1} / {totalQuestions}
                  </span>
                  <span className="rounded-md bg-[var(--surface-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-muted)]">
                    {currentQuestion.difficulty}
                  </span>
                  {currentQuestion.moduleTag && (
                    <span className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 text-xs text-[var(--text-muted)]">
                      {currentQuestion.moduleTag}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleFlag(currentQuestion.id)}
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    flaggedIds.has(currentQuestion.id)
                      ? "border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300"
                      : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>
                    {flaggedIds.has(currentQuestion.id)
                      ? lang === "bn"
                        ? "ফ্ল্যাগ করা হয়েছে"
                        : "Flagged"
                      : lang === "bn"
                        ? "পরে রিভিউ"
                        : "Flag"}
                  </span>
                </button>
              </div>

              <h2 className="text-[17.5px] sm:text-[19px] font-bold leading-relaxed text-[var(--text)]">
                <RichText text={currentQuestion.question[lang]} />
              </h2>

              {currentQuestion.codeSnippet && (
                <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--code-surface)] p-4 font-mono-code text-[13px] leading-relaxed text-[var(--on-code-surface)]">
                  <code>{currentQuestion.codeSnippet}</code>
                </pre>
              )}

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, optIdx) => {
                  const isSelected = answers[currentQuestion.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: optIdx,
                        }))
                      }
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        isSelected
                          ? "border-[var(--brand)] bg-[var(--brand)]/10 text-[var(--text)] shadow-xs"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)]/60 hover:bg-[var(--surface-alt)]/60"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono-code text-xs font-bold ${
                          isSelected
                            ? "bg-[var(--brand)] text-[var(--on-brand)]"
                            : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                        }`}
                      >
                        {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                      </span>
                      <span className="text-[14.5px] leading-relaxed">
                        <RichText text={opt[lang]} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Question Bar */}
              <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13.5px] font-semibold text-[var(--text)] transition hover:border-[var(--brand)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{lang === "bn" ? "পূর্ববর্তী" : "Previous"}</span>
                </button>

                {currentIdx < totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-[13.5px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer"
                  >
                    <span>{lang === "bn" ? "পরবর্তী প্রশ্ন" : "Next Question"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      answeredCount < totalQuestions
                        ? setConfirmSubmitOpen(true)
                        : void handleSubmitExam()
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-[13.5px] font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer"
                  >
                    <span>{lang === "bn" ? "শেষ ও সাবমিট" : "Finish & Submit"}</span>
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </section>

            {/* Right Question Navigator Grid */}
            <aside className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 self-start space-y-3.5">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">
                <span>{lang === "bn" ? "প্রশ্ন ন্যাভিগেটর" : "Question Navigator"}</span>
                <span className="font-mono-code">
                  {answeredCount}/{totalQuestions}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {session.questions.map((q, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[q.id] !== undefined;
                  const isFlagged = flaggedIds.has(q.id);

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`relative flex h-9 items-center justify-center rounded-lg border font-mono-code text-xs font-bold transition cursor-pointer ${
                        isCurrent
                          ? "border-[var(--brand)] ring-2 ring-[var(--brand)]/35 bg-[var(--brand)] text-[var(--on-brand)]"
                          : isAnswered
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                            : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:border-[var(--brand)]/60"
                      }`}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-amber-500"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[var(--border)] pt-3 text-[11.5px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/40 border border-emerald-500" />
                  {lang === "bn" ? "উত্তরিত" : "Answered"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[var(--surface-alt)] border border-[var(--border)]" />
                  {lang === "bn" ? "বাকি" : "Unanswered"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  {lang === "bn" ? "ফ্ল্যাগ" : "Flagged"}
                </span>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* ==================== PHASE 3: RESULT ==================== */}
      {phase === "result" && result && (
        <div className="space-y-8">
          {/* Pass / Fail Summary Banner */}
          <section
            className={`rounded-2xl border-2 p-6 sm:p-8 space-y-5 ${
              result.passed
                ? "border-emerald-500/60 bg-emerald-500/[0.07]"
                : "border-rose-500/50 bg-rose-500/[0.06]"
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-sm font-bold">
                  {result.passed ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        {lang === "bn"
                          ? "অভিনন্দন! তুমি ফাইনাল এক্সামে পাস করেছো!"
                          : "Congratulations! You Passed the Final Exam!"}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                      <span className="text-rose-700 dark:text-rose-300">
                        {lang === "bn"
                          ? "এবার পাস মার্ক পূর্ণ হয়নি — রিভিউ দেখে আবার চেষ্টা করো"
                          : "Not Quite There Yet — Review Explanations & Try Again"}
                      </span>
                    </>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text)]">
                  {lang === "bn"
                    ? `তোমার স্কোর: ${Math.round(result.scorePercent)}% (${result.correctCount}/${result.totalQuestions})`
                    : `Your Score: ${Math.round(result.scorePercent)}% (${result.correctCount}/${result.totalQuestions})`}
                </h1>
                <p className="text-[14px] text-[var(--text-muted)]">
                  {lang === "bn"
                    ? `পাস মার্ক: ${result.passPercent}% · ট্যাব সুইচ: ${result.tabSwitchCount}`
                    : `Pass Threshold: ${result.passPercent}% · Tab Switches: ${result.tabSwitchCount}`}
                  {result.flagged &&
                    (lang === "bn"
                      ? " · (অতিরিক্ত ট্যাব সুইচের কারণে ফ্ল্যাগড)"
                      : " · (Flagged for excessive tab switches)")}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {result.certificate && (
                  <Link
                    href={`/verify/${encodeURIComponent(result.certificate.certCode)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2.5 text-[13.5px] font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>
                      {lang === "bn" ? "পাবলিক ভেরিফাই পেজ" : "Public Verify Page"}
                    </span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setPhase("briefing");
                    setResult(null);
                    setSession(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[13.5px] font-semibold text-[var(--text)] transition hover:border-[var(--brand)] cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>{lang === "bn" ? "আবার এক্সাম দাও" : "Retake Exam"}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Instant CertificateCard on Pass */}
          {result.passed && result.certificate && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[var(--text)]">
                {lang === "bn"
                  ? "তোমার ভেরিফায়েড সার্টিফিকেট প্রস্তুত!"
                  : "Your Verified Certificate Is Ready!"}
              </h2>
              <CertificateCard certificate={result.certificate} />
            </section>
          )}

          {/* Upgrade to Paid Live Zoom Gold Certificate CTA */}
          <section className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-amber-500/45 bg-gradient-to-r from-amber-500/[0.11] via-[var(--surface)] to-amber-500/[0.04] p-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                {lang === "bn"
                  ? "গোল্ড সিল আপগ্রেড · লাইভ জুম ইন্টারভিউ"
                  : "GOLD SEAL UPGRADE · LIVE ZOOM INTERVIEW"}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text)]">
                {lang === "bn"
                  ? "পেইড লাইভ জুম গোল্ড সার্টিফিকেটে আপগ্রেড করো!"
                  : "Upgrade to Paid Live Zoom Gold Certificate"}
              </h3>
              <p className="text-[14px] leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "সিনিয়র ইঞ্জিনিয়ারের সাথে লাইভ জুম টেকনিক্যাল ইন্টারভিউ সম্পন্ন করে তোমার সার্টিফিকেটে গোল্ড সিল ও ইন্টারভিউয়ারের অফিসিয়াল রিভিউ যুক্ত করো।"
                  : "Complete a live 1-on-1 Zoom technical interview with an engineer to upgrade your credential with the Gold Seal and official interviewer evaluation."}
              </p>
            </div>
            <Link
              href={`/mentorship?plan=live-interview-cert&course=${encodeURIComponent(course.slug)}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-[14px] font-bold text-white shadow-sm transition hover:bg-amber-500 dark:bg-amber-500 dark:text-slate-950"
            >
              <Video className="h-4 w-4" />
              <span>
                {lang === "bn" ? "গোল্ড সিল বুক করো" : "Upgrade to Gold Seal"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

          {/* Question-by-Question Bilingual Review */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[var(--text)]">
                {lang === "bn"
                  ? "প্রশ্ন-ভিত্তিক বিস্তারিত রিভিউ ও ব্যাখ্যা"
                  : "Question-by-Question Review & Explanations"}
              </h2>

              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: "all", bn: `সব (${result.review.length})`, en: `All (${result.review.length})` },
                    {
                      id: "wrong",
                      bn: `ভুল (${result.review.filter((r) => !r.isCorrect).length})`,
                      en: `Incorrect (${result.review.filter((r) => !r.isCorrect).length})`,
                    },
                    {
                      id: "correct",
                      bn: `সঠিক (${result.review.filter((r) => r.isCorrect).length})`,
                      en: `Correct (${result.review.filter((r) => r.isCorrect).length})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      reviewFilter === tab.id
                        ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {tab[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredReview.map((item, idx) => (
                <article
                  key={item.questionId}
                  className={`rounded-xl border p-5 space-y-3 ${
                    item.isCorrect
                      ? "border-emerald-500/35 bg-[var(--surface)]"
                      : "border-rose-500/35 bg-[var(--surface)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-bold text-[var(--text-muted)]">
                      #{idx + 1} · {item.difficulty}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.isCorrect
                          ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                          : "bg-rose-500/12 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {item.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {lang === "bn" ? "সঠিক" : "Correct"}
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          {lang === "bn" ? "ভুল" : "Incorrect"}
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="text-[15.5px] font-bold leading-relaxed text-[var(--text)]">
                    <RichText text={item.question[lang]} />
                  </h3>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {item.options.map((opt, optIdx) => {
                      const isCorrectOpt = optIdx === item.correctIndex;
                      const isSelectedOpt = optIdx === item.selectedIndex;
                      return (
                        <div
                          key={optIdx}
                          className={`rounded-lg border px-3 py-2 text-[13.5px] ${
                            isCorrectOpt
                              ? "border-emerald-500/50 bg-emerald-500/10 font-semibold text-emerald-900 dark:text-emerald-200"
                              : isSelectedOpt
                                ? "border-rose-500/50 bg-rose-500/10 text-rose-900 dark:text-rose-200"
                                : "border-[var(--border)]/70 bg-[var(--surface-alt)]/40 text-[var(--text-muted)]"
                          }`}
                        >
                          <span className="mr-2 font-mono-code text-xs font-bold">
                            {OPTION_LETTERS[optIdx] ?? optIdx + 1}.
                          </span>
                          <RichText text={opt[lang]} />
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-lg bg-[var(--surface-alt)]/75 px-4 py-3 text-[13.5px] leading-relaxed text-[var(--text)]">
                    <strong className="text-[var(--brand)]">
                      {lang === "bn" ? "ব্যাখ্যা: " : "Explanation: "}
                    </strong>
                    <RichText text={item.explanation[lang]} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
