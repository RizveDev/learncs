"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Flame,
  Trophy,
  BookOpen,
  FolderGit2,
  Shuffle,
  Download,
  Upload,
  UserCircle2,
  ArrowRight,
  Cloud,
  CheckCircle2,
  XCircle,
  Clock,
  Code2,
  ShieldAlert,
  Brain,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { LessonStatus, ReviewItem } from "@/types/content";
import type { DashboardViewData } from "@/lib/dashboard-view";
import { RichText } from "./RichText";
import { SyncStatusBadge } from "./SyncStatusBadge";
import { useToast } from "./ToastProvider";
import { BuilderMindsetCard } from "./BuilderMindsetCard";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBnDigits(value: number): string {
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

function getResumeLessonSlugFromSlugs(
  lessonSlugs: string[],
  lessonStatus: Record<string, LessonStatus>
): string | null {
  if (lessonSlugs.length === 0) return null;
  const learningSlug = lessonSlugs.find((slug) => lessonStatus[slug] === "learning");
  if (learningSlug) return learningSlug;
  const untouchedSlug = lessonSlugs.find(
    (slug) => lessonStatus[slug] !== "done" && lessonStatus[slug] !== "skip"
  );
  if (untouchedSlug) return untouchedSlug;
  const incompleteSlug = lessonSlugs.find((slug) => lessonStatus[slug] !== "done");
  if (incompleteSlug) return incompleteSlug;
  return lessonSlugs[0];
}

export function DashboardClient({ data }: { data: DashboardViewData }) {
  const {
    lang,
    lessonStatus,
    completedLessons,
    solvedExercises,
    solvedProblems,
    mysterySolved,
    reviewQueue,
    dueReviewItems,
    answerReviewItem,
    completedWarRooms,
    completedAdrs,
    projectChecklist,
    activityLog,
    currentStreak,
    bestStreak,
    profile,
    user,
    authEnabled,
    exportProgressJson,
    importProgressJson,
    mounted,
  } = useApp();

  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [reviewOffset, setReviewOffset] = useState(0);
  const [submittedReview, setSubmittedReview] = useState<{
    item: ReviewItem;
    picked: number;
    isCorrect: boolean;
    nextIntervalLabel: string;
    mastered: boolean;
  } | null>(null);

  const tierStats = data.exerciseTiers.map(({ tier, total }) => {
    const solved = mounted
      ? solvedExercises.filter((id) => data.exerciseTierById[id] === tier).length
      : 0;
    return { tier, total, solved };
  });

  const arenaStats = data.arenaDifficulties.map(({ difficulty, total }) => {
    const solved = mounted
      ? solvedProblems.filter((slug) => data.problemDifficultyBySlug[slug] === difficulty).length
      : 0;
    return { difficulty, total, solved };
  });

  const completedProjects = mounted
    ? data.projects.filter(
        (project) =>
          (projectChecklist[project.slug]?.length ?? 0) >= project.deliverableCount
      ).length
    : 0;

  const warRoomDoneCount = mounted ? completedWarRooms.length : 0;
  const adrDoneCount = mounted ? completedAdrs.length : 0;
  const principalDoneCount = warRoomDoneCount + adrDoneCount;

  const activeReviewItem =
    submittedReview?.item ??
    (mounted && dueReviewItems.length > 0
      ? dueReviewItems[reviewOffset % dueReviewItems.length]
      : null);

  const handleReviewAnswer = (item: ReviewItem, idx: number) => {
    if (submittedReview) return;
    const isCorrect = idx === item.correctIndex;
    const mastered = isCorrect && item.intervalDays >= 14;
    let nextIntervalLabel = "1d";
    if (isCorrect) {
      if (mastered) nextIntervalLabel = "Mastered";
      else if (item.intervalDays < 3) nextIntervalLabel = "3d";
      else if (item.intervalDays < 7) nextIntervalLabel = "7d";
      else nextIntervalLabel = "14d";
    }
    setSubmittedReview({
      item,
      picked: idx,
      isCorrect,
      nextIntervalLabel,
      mastered,
    });
    answerReviewItem(item.quizId, isCorrect);
  };

  const handleNextReviewCard = () => {
    const wasWrong = submittedReview && !submittedReview.isCorrect;
    setSubmittedReview(null);
    if (wasWrong) {
      setReviewOffset((prev) => prev + 1);
    }
  };

  const sm2Steps = [
    { label: "1d", days: 1 },
    { label: "3d", days: 3 },
    { label: "7d", days: 7 },
    { label: "14d", days: 14 },
    { label: "Mastered", days: 99 },
  ];

  // Unified Practice + Arena totals
  const solvedTriageCount = mounted ? solvedExercises.length : 0;
  const solvedArenaCount = mounted ? solvedProblems.length : 0;
  const totalSolvedPractice = solvedTriageCount + solvedArenaCount;
  const totalPracticeItems = data.exercisesCount + data.problemsCount;
  const overallPct =
    totalPracticeItems > 0 ? Math.round((totalSolvedPractice / totalPracticeItems) * 100) : 0;
  const ringCirc = 2 * Math.PI * 50;
  const ringDash = mounted ? (overallPct / 100) * ringCirc : 0;

  // Fix false "1d / 1d" on fresh empty accounts
  const hasActivity =
    mounted &&
    Object.keys(activityLog).length > 0 &&
    Object.values(activityLog).some((count) => count > 0);
  const displayCurrentStreak = hasActivity ? currentStreak : 0;
  const displayBestStreak = hasActivity ? bestStreak : 0;

  // Course progress summary
  const courseProgressList = data.courses.map((course) => {
    const slugs = course.lessonSlugs;
    const done = mounted ? slugs.filter((s) => lessonStatus[s] === "done").length : 0;
    const learning = mounted ? slugs.filter((s) => lessonStatus[s] === "learning").length : 0;
    const pct = slugs.length > 0 ? Math.round((done / slugs.length) * 100) : 0;
    return { course, total: slugs.length, done, learning, pct };
  });
  const activeCoursesCount = courseProgressList.filter((c) => c.done > 0 || c.learning > 0).length;

  // Recommended next 15-min step: prefer an in-progress course, else flagship os-memory, else first uncompleted lesson
  const inProgressCourse = courseProgressList.find(
    (c) => (c.done > 0 || c.learning > 0) && c.done < c.total
  )?.course;
  const osMemoryCourse = data.courses.find((c) => c.slug === "os-memory") ?? data.courses[0];
  const fallbackNextLesson =
    data.lessons.find((l) => !completedLessons.includes(l.slug)) ?? data.lessons[0];

  const targetCourse = inProgressCourse ?? osMemoryCourse;
  const targetCourseResumeSlug = targetCourse
    ? getResumeLessonSlugFromSlugs(targetCourse.lessonSlugs, mounted ? lessonStatus : {})
    : null;
  const targetCourseLesson = targetCourseResumeSlug
    ? data.lessons.find((l) => l.slug === targetCourseResumeSlug)
    : undefined;
  const isTargetCourseFullyDone = targetCourse
    ? targetCourse.lessonSlugs.every((s) => mounted && lessonStatus[s] === "done")
    : false;

  const recommendedLesson =
    !isTargetCourseFullyDone && targetCourseLesson ? targetCourseLesson : fallbackNextLesson;
  const preferredCourse =
    !isTargetCourseFullyDone &&
    targetCourse &&
    targetCourse.lessonSlugs.includes(recommendedLesson.slug)
      ? targetCourse
      : undefined;
  const defaultCourse = data.lessonDefaultCourse[recommendedLesson.slug];
  const recommendedCourse = preferredCourse ?? defaultCourse ?? osMemoryCourse;
  const recommendedCourseSlug = recommendedCourse?.slug ?? "";
  const recommendedCourseTitle = recommendedCourse?.shortTitle ?? "";
  const recommendedHref = `/lessons/${recommendedLesson.slug}?course=${recommendedCourseSlug}`;
  const targetCourseDone = targetCourse
    ? targetCourse.lessonSlugs.filter((s) => mounted && lessonStatus[s] === "done").length
    : 0;
  const targetCoursePct =
    targetCourse && targetCourse.lessonSlugs.length > 0
      ? Math.round((targetCourseDone / targetCourse.lessonSlugs.length) * 100)
      : 0;
  const allLessonsDone =
    mounted && data.lessons.length > 0 && completedLessons.length >= data.lessons.length;
  const dueReviewCount = mounted ? dueReviewItems.length : 0;

  // Build last 42 days (6 weeks) heatmap
  const days = Array.from({ length: 42 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (41 - idx));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
    return { key, count: mounted ? activityLog[key] ?? 0 : 0 };
  });

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `learncs-progress-${profile.username}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast(lang === "bn" ? "ব্যাকআপ ডাউনলোড হয়েছে!" : "Backup downloaded!", "success");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    f.text().then((raw) => {
      const ok = importProgressJson(raw);
      toast(
        ok
          ? lang === "bn"
            ? "প্রগ্রেস রিস্টোর সফল!"
            : "Progress restored!"
          : lang === "bn"
            ? "ভুল JSON ফাইল।"
            : "Invalid JSON file.",
        ok ? "success" : "error"
      );
    });
    e.target.value = "";
  };

  const kpiCards = [
    {
      icon: BookOpen,
      color: "text-emerald-500",
      label: { bn: "সম্পন্ন লেসন", en: "Lessons Done" },
      val: `${mounted ? completedLessons.length : 0} / ${data.lessons.length}`,
      sub:
        lang === "bn"
          ? `${activeCoursesCount}/${data.courses.length} কোর্স সক্রিয়`
          : `${activeCoursesCount}/${data.courses.length} courses started`,
    },
    {
      icon: Trophy,
      color: "text-amber-500",
      label: { bn: "প্র্যাকটিস ও Arena সমাধান", en: "Practice & Arena Solved" },
      val: `${totalSolvedPractice} / ${totalPracticeItems}`,
      sub: `Arena: ${solvedArenaCount}/${data.problemsCount} · Triage: ${solvedTriageCount}/${data.exercisesCount}`,
    },
    {
      icon: FolderGit2,
      color: "text-violet-500",
      label: { bn: "পোর্টফোলিও প্রজেক্ট", en: "Portfolio Projects" },
      val: `${completedProjects} / ${data.projectsCount}`,
      sub:
        lang === "bn"
          ? "গিটহাব ডেলিভারেবল চেকলিস্ট"
          : "Verified GitHub deliverables",
    },
    {
      icon: Flame,
      color: "text-rose-500",
      label: { bn: "সক্রিয় স্ট্রিক", en: "Active Streak" },
      val: `${displayCurrentStreak}d`,
      sub:
        lang === "bn"
          ? `সেরা স্ট্রিক: ${displayBestStreak}d`
          : `Best streak: ${displayBestStreak}d`,
      href: undefined as string | undefined,
    },
    {
      icon: ShieldAlert,
      color: "text-cyan-500",
      label: { bn: "Principal War-Room ও ADR", en: "Principal War-Room & ADR" },
      val: `${principalDoneCount} / ${data.warRoomsCount + data.adrLabsCount}`,
      sub: `War-Rooms: ${warRoomDoneCount}/${data.warRoomsCount} · ADRs: ${adrDoneCount}/${data.adrLabsCount}`,
      href: "/practice?mode=principal",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-full px-4 py-8 sm:px-6 lg:px-8 space-y-8 text-[var(--text)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <span className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
            LEARNER DASHBOARD
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-[var(--text)]">
            {lang === "bn" ? `স্বাগতম, ${profile.displayName}` : `Welcome, ${profile.displayName}`}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{profile.targetRole}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SyncStatusBadge />
          {authEnabled && !user && (
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--text-muted)] transition hover:border-emerald-500 hover:text-[var(--text)]"
            >
              <Cloud className="h-4 w-4 text-emerald-500" />
              {lang === "bn" ? "ক্লাউড সিঙ্ক সাইন-ইন" : "Cloud Sync Sign In"}
            </Link>
          )}
          <Link
            href={`/u/${profile.username}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500"
          >
            <UserCircle2 className="h-4 w-4 text-emerald-500" />
            {lang === "bn" ? "পাবলিক প্রোফাইল দেখো" : "Public Skill Profile"}
          </Link>
          <Link
            href="/practice?mode=mystery"
            className="inline-flex items-center gap-1.5 rounded-xl bg-fuchsia-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-fuchsia-700"
          >
            <Shuffle className="h-4 w-4" />
            {lang === "bn" ? "Mystery Challenge" : "Mystery Challenge"}
          </Link>
        </div>
      </div>

      {/* 100-Day Builder Identity, Tiny Daily Minimum & Active Reps Cockpit */}
      <BuilderMindsetCard />

      {/* Recommended Next 15-Min Step Card */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
              <Clock className="h-3 w-3" />
              {allLessonsDone
                ? lang === "bn"
                  ? "সব লেসন সম্পন্ন — রিভিউ ও প্র্যাকটিস চালিয়ে যাও"
                  : "All lessons done — review & practice"
                : lang === "bn"
                  ? "পরবর্তী ১৫ মিনিটের ধাপ"
                  : "Recommended Next 15-Min Step"}
            </span>
            <Link
              href={`/courses/${recommendedCourseSlug}`}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)] transition hover:border-emerald-500 hover:text-[var(--text)]"
            >
              {recommendedCourseTitle} · ~{recommendedLesson.readMinutes}m
            </Link>
          </div>
          <h2 className="text-lg font-extrabold text-[var(--text)]">
            <RichText text={recommendedLesson.title[lang]} />
          </h2>
          <p className="text-xs text-[var(--text-muted)] line-clamp-2">
            <RichText text={recommendedLesson.summary[lang]} />
          </p>
          {targetCourse && (
            <div className="flex items-center gap-2 pt-1">
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${targetCoursePct}%` }}
                />
              </div>
              <span className="font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                {targetCourseDone}/{targetCourse.lessonSlugs.length}{" "}
                {lang === "bn" ? "লেসন" : "lessons"}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {dueReviewCount > 0 && (
            <Link
              href="#review-section"
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/10 px-3.5 py-2.5 text-xs font-bold text-violet-700 transition hover:border-violet-500 dark:text-violet-300"
            >
              <Brain className="h-3.5 w-3.5" />
              {lang === "bn" ? `রিভিউ করো (${dueReviewCount})` : `Review due (${dueReviewCount})`}
            </Link>
          )}
          <Link
            href="/practice?mode=arena"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-muted)] transition hover:border-emerald-500 hover:text-[var(--text)]"
          >
            <Code2 className="h-3.5 w-3.5 text-emerald-500" />
            {lang === "bn" ? "প্র্যাকটিস করো" : "Practice"}
          </Link>
          {authEnabled && !user && (
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-muted)] transition hover:border-emerald-500 hover:text-[var(--text)]"
            >
              <Cloud className="h-3.5 w-3.5 text-emerald-500" />
              {lang === "bn" ? "সিঙ্ক সেভ করো" : "Sync Progress"}
            </Link>
          )}
          <Link
            href={recommendedHref}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            {lang === "bn" ? "এখনই শুরু করো" : "Resume Lesson"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Top 5 Unified KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpiCards.map((kpi, i) => {
          const Icon = kpi.icon;
          const cardInner = (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  {kpi.label[lang]}
                </span>
                <Icon className={`h-5 w-5 shrink-0 ${kpi.color}`} />
              </div>
              <div className="mt-2 font-mono-code text-2xl font-extrabold text-[var(--text)]">
                {kpi.val}
              </div>
              <div className="mt-1 flex items-center justify-between gap-1 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                <span className="truncate">{kpi.sub}</span>
                {kpi.href && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-cyan-500" />}
              </div>
            </>
          );

          if (kpi.href) {
            return (
              <Link
                key={i}
                href={kpi.href}
                className="group rounded-2xl border border-cyan-500/35 bg-[var(--surface)] p-5 shadow-sm transition hover:border-cyan-500 hover:shadow-md"
              >
                {cardInner}
              </Link>
            );
          }

          return (
            <div
              key={i}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
            >
              {cardInner}
            </div>
          );
        })}
      </div>

      {/* Weak-Spot Review (SM-2 Spaced Repetition) */}
      <section
        id="review-section"
        className="scroll-mt-20 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-violet-500/15 p-2.5 text-violet-600 dark:text-violet-400">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-[var(--text)]">
                  {lang === "bn"
                    ? "দুর্বল জায়গার রিভিউ (SM-2 Spaced Repetition)"
                    : "Weak-Spot Review (SM-2 Spaced Repetition)"}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono-code text-[11px] font-bold ${
                    mounted && dueReviewItems.length > 0
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  }`}
                >
                  {mounted ? dueReviewItems.length : 0}{" "}
                  {lang === "bn" ? "বাকি" : "due"}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {lang === "bn"
                  ? "ভুল হওয়া লেসন কুইজগুলো SM-2 ইন্টারভালে (1d → 3d → 7d → 14d → Mastered) রিভিউ করে দীর্ঘমেয়াদী স্মৃতিতে গেঁথে নাও।"
                  : "Review missed lesson quizzes on an adaptive SM-2 schedule (1d → 3d → 7d → 14d → Mastered) until mastered."}
              </p>
            </div>
          </div>

          {mounted && reviewQueue.length > 0 && (
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
              <RotateCcw className="h-3.5 w-3.5 text-violet-500" />
              {lang === "bn"
                ? `মোট কিউ: ${reviewQueue.length}`
                : `Total queued: ${reviewQueue.length}`}
            </div>
          )}
        </div>

        {activeReviewItem ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/50 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/lessons/${activeReviewItem.lessonSlug}`}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-code text-[11px] font-bold text-[var(--text-muted)] transition hover:border-emerald-500 hover:text-[var(--text)]"
                >
                  {activeReviewItem.lessonSlug}
                </Link>
                <span className="rounded-md bg-violet-500/15 px-2 py-0.5 font-mono-code text-[11px] font-bold text-violet-600 dark:text-violet-400">
                  {lang === "bn"
                    ? `স্ট্রিক: ${activeReviewItem.streak}`
                    : `Streak: ${activeReviewItem.streak}`}
                </span>
              </div>

              <div className="flex items-center gap-1 font-mono-code text-[10px] font-bold">
                {sm2Steps.map((step, idx) => {
                  const isCurrent =
                    !submittedReview &&
                    activeReviewItem.intervalDays === step.days;
                  const isTarget =
                    submittedReview &&
                    submittedReview.nextIntervalLabel === step.label;
                  const isPassed =
                    activeReviewItem.intervalDays > step.days ||
                    (submittedReview?.mastered && step.days <= 14);
                  return (
                    <React.Fragment key={step.label}>
                      {idx > 0 && (
                        <span className="text-[var(--text-muted)]/60">→</span>
                      )}
                      <span
                        className={`rounded px-1.5 py-0.5 ${
                          isTarget
                            ? submittedReview.isCorrect
                              ? "bg-emerald-500 text-white"
                              : "bg-amber-500 text-white"
                            : isCurrent
                              ? "bg-violet-500 text-white"
                              : isPassed
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-[var(--surface)] text-[var(--text-muted)]"
                        }`}
                      >
                        {step.label}
                      </span>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            <h3 className="text-sm font-bold leading-snug text-[var(--text)] sm:text-base">
              <RichText text={activeReviewItem.question[lang]} />
            </h3>

            <div className="space-y-2">
              {activeReviewItem.options.map((opt, idx) => {
                let cls =
                  "border-[var(--border)] bg-[var(--surface)] hover:border-violet-500/60";
                if (submittedReview) {
                  if (idx === activeReviewItem.correctIndex) {
                    cls =
                      "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200";
                  } else if (idx === submittedReview.picked) {
                    cls =
                      "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200";
                  } else {
                    cls = "border-[var(--border)] bg-[var(--surface)] opacity-60";
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(submittedReview)}
                    onClick={() => handleReviewAnswer(activeReviewItem, idx)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border-2 px-4 py-2.5 text-left text-sm font-medium transition ${
                      submittedReview ? "cursor-default" : "cursor-pointer"
                    } ${cls}`}
                  >
                    <span>
                      <RichText text={opt[lang]} />
                    </span>
                    {submittedReview && idx === activeReviewItem.correctIndex && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    )}
                    {submittedReview &&
                      idx === submittedReview.picked &&
                      idx !== activeReviewItem.correctIndex && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      )}
                  </button>
                );
              })}
            </div>

            {submittedReview && (
              <div className="space-y-3 pt-1">
                <div
                  className={`flex items-start gap-2 rounded-xl p-3.5 text-xs font-medium leading-relaxed ${
                    submittedReview.isCorrect
                      ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                      : "bg-amber-500/10 text-amber-800 dark:text-amber-200"
                  }`}
                >
                  {submittedReview.isCorrect ? (
                    <Trophy className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <RotateCcw className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>
                    <RichText text={activeReviewItem.explanation[lang]} />
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 font-mono-code text-xs font-bold">
                    {submittedReview.mastered ? (
                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-600 dark:text-emerald-400">
                        {lang === "bn"
                          ? "মাস্টার্ড! কিউ থেকে সম্পন্ন হয়েছে"
                          : "Mastered! Graduated from review queue"}
                      </span>
                    ) : submittedReview.isCorrect ? (
                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-600 dark:text-emerald-400">
                        {lang === "bn"
                          ? `পরবর্তী রিভিউ: ${submittedReview.nextIntervalLabel}`
                          : `Interval advanced: ${activeReviewItem.intervalDays}d → ${submittedReview.nextIntervalLabel}`}
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-500/15 px-3 py-1 text-amber-700 dark:text-amber-300">
                        {lang === "bn"
                          ? "ইন্টারভাল রিসেট: 1d (আবার রিভিউ হবে)"
                          : "Interval reset → 1d (kept in due queue)"}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextReviewCard}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-700 cursor-pointer"
                  >
                    {dueReviewItems.length > 0
                      ? lang === "bn"
                        ? `পরবর্তী কার্ড (${dueReviewItems.length} বাকি)`
                        : `Next Review Card (${dueReviewItems.length} left)`
                      : lang === "bn"
                        ? "রিভিউ সম্পন্ন করো"
                        : "Finish Review"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
            <div className="flex items-start gap-3 max-w-2xl">
              <div className="rounded-xl bg-emerald-500/15 p-2 text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-[var(--text)]">
                  {lang === "bn" ? "সব রিভিউ সম্পন্ন! (All Caught Up)" : "All Caught Up"}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "যেকোনো লেসনের কুইজে ভুল উত্তর দিলে প্রশ্নটি স্বয়ংক্রিয়ভাবে এখানে SM-2 Spaced Repetition কিউতে যুক্ত হবে (1d → 3d → 7d → 14d → Mastered)।"
                    : "Any lesson quiz question you miss automatically enters your SM-2 Spaced Repetition queue here (1d → 3d → 7d → 14d → Mastered) so weak spots turn into permanent recall."}
                </p>
                {mounted && reviewQueue.length > 0 && (
                  <p className="font-mono-code text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    {lang === "bn"
                      ? `${reviewQueue.length}টি কার্ড পরবর্তী নির্ধারিত তারিখের জন্য শিডিউল করা আছে।`
                      : `${reviewQueue.length} item${reviewQueue.length === 1 ? "" : "s"} scheduled for upcoming review dates.`}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500"
              >
                <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                {lang === "bn" ? "কোর্স দেখো" : "Browse Courses"}
              </Link>
              <Link
                href="/practice?mode=principal"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-cyan-700"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                {lang === "bn" ? "Principal War-Room & ADR" : "Principal War-Room & ADR"}
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Unified Practice + Arena Progress Ring & Daily Activity Heatmap */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[var(--text)]">
              {lang === "bn"
                ? "প্র্যাকটিস ও Arena প্রগ্রেস"
                : "Practice & Problem Arena Progress"}
            </h2>
            <div className="flex gap-2">
              <Link
                href="/practice?mode=arena"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-bold text-[var(--text-muted)] transition hover:border-emerald-500 hover:text-[var(--text)]"
              >
                <Code2 className="h-3.5 w-3.5 text-emerald-500" />
                Arena ({solvedArenaCount}/{data.problemsCount})
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <svg width="128" height="128" viewBox="0 0 128 128" className="shrink-0">
              <circle
                cx="64"
                cy="64"
                r="50"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-[var(--surface-alt)]"
              />
              <circle
                cx="64"
                cy="64"
                r="50"
                fill="none"
                stroke="#10b981"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${ringDash} ${ringCirc}`}
                transform="rotate(-90 64 64)"
              />
              <text
                x="64"
                y="62"
                textAnchor="middle"
                className="fill-current font-mono-code text-2xl font-extrabold"
              >
                {mounted ? overallPct : 0}%
              </text>
              <text
                x="64"
                y="80"
                textAnchor="middle"
                className="fill-[var(--text-muted)] text-[10px] font-bold"
              >
                SOLVED
              </text>
            </svg>

            <div className="flex-1 space-y-3 min-w-[200px]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn"
                  ? `ট্রিয়াজ টায়ার (${toBnDigits(data.exercisesCount)})`
                  : `Triage Tiers (${data.exercisesCount})`}
              </div>
              {tierStats.map((ts) => {
                const color =
                  ts.tier === "Apprentice"
                    ? "bg-emerald-500"
                    : ts.tier === "Practitioner"
                      ? "bg-amber-500"
                      : "bg-rose-500";
                const p = ts.total ? Math.round((ts.solved / ts.total) * 100) : 0;
                return (
                  <div key={ts.tier}>
                    <div className="flex justify-between text-xs font-bold">
                      <span>{ts.tier}</span>
                      <span className="font-mono-code text-[var(--text-muted)]">
                        {ts.solved}/{ts.total}
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${p}%` }} />
                    </div>
                  </div>
                );
              })}

              <div className="pt-2 border-t border-[var(--border)]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--text-muted)]">
                    Arena ({data.problemsCount})
                  </span>
                  <div className="flex gap-2 font-mono-code text-[11px] font-bold">
                    {arenaStats.map((as) => (
                      <span
                        key={as.difficulty}
                        className={
                          as.difficulty === "Easy"
                            ? "text-emerald-500"
                            : as.difficulty === "Medium"
                              ? "text-amber-500"
                              : "text-rose-500"
                        }
                      >
                        {as.difficulty[0]}: {as.solved}/{as.total}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-1.5 text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400">
                  Mystery Triage Solved: {mounted ? mysterySolved.length : 0}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {lang === "bn" ? "ডেইলি স্ট্রিক ক্যালেন্ডার (৪২ দিন)" : "Daily Activity Heatmap (42 Days)"}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {lang === "bn"
                ? "প্রতিদিন অন্তত ১টি লেসন বা প্রবলেম সমাধান করে স্ট্রিক ধরে রাখো!"
                : "Complete one lesson or problem a day to keep your streak alive."}
            </p>
            <div className="mt-4 grid grid-cols-14 gap-1.5">
              {days.map((d) => (
                <div
                  key={d.key}
                  title={`${d.key}: ${d.count} actions`}
                  className={`aspect-square rounded-sm transition ${
                    d.count === 0
                      ? "bg-[var(--surface-alt)]"
                      : d.count === 1
                        ? "bg-emerald-500/40"
                        : d.count < 4
                          ? "bg-emerald-500/75"
                          : "bg-emerald-500"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Export JSON
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" /> Import JSON
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Unified 12 Courses Progress Grid */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {lang === "bn"
                ? `সব কোর্স প্রগ্রেস (${data.courses.length} কোর্স)`
                : `All Course Tracks (${data.courses.length} Courses)`}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === "bn"
                ? "যেকোনো কোর্সে ক্লিক করে সিলেবাস ও লেসন চালু করো।"
                : "Jump into any structured course track to continue your progress."}
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            {lang === "bn" ? "সব কোর্স দেখো" : "Browse All Courses"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {courseProgressList.map(({ course, total, done, pct }) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/60 p-3.5 transition hover:border-emerald-500/70"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-extrabold text-[var(--text)] group-hover:text-emerald-500">
                  {course.shortTitle}
                </span>
                <span className="shrink-0 font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
                  {done}/{total}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
