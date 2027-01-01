"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Flame,
  FolderGit2,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { COURSES, getCourseLessonSlugs } from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export function ProfileClient({ username }: { username: string }) {
  const {
    lang,
    profile,
    lessonStatus,
    solvedExercises,
    mysterySolved,
    projectChecklist,
    projectLinks,
    currentStreak,
    mounted,
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(encodeURIComponent(window.location.href));
  }, []);

  const isLocalOwner = username === "guest" || username === profile.username;
  const displayName = isLocalOwner ? profile.displayName : username;
  const role = isLocalOwner ? profile.targetRole : "Systems & Full-Stack Engineer";
  const bio = isLocalOwner
    ? profile.bio
    : "Verified proof-of-work engineering profile on KarmoLabs.";
  const doneLessons = mounted
    ? Object.values(lessonStatus).filter((v) => v === "done").length
    : 0;
  const verificationId = `KL-${username.slice(0, 6).toUpperCase()}-${doneLessons}${mounted ? solvedExercises.length : 0}`;

  // Live courses progress breakdown (SDT Competence)
  const courseProgress = useMemo(() => {
    return COURSES.map((c) => {
      const slugs = getCourseLessonSlugs(c);
      const total = slugs.length;
      const done = mounted
        ? slugs.filter((s) => lessonStatus[s] === "done").length
        : 0;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const nextSlug = slugs.find((s) => lessonStatus[s] !== "done") ?? slugs[0];
      return { course: c, done, total, pct, nextSlug };
    }).filter((x) => x.total > 0);
  }, [lessonStatus, mounted]);

  // Zeigarnik Effect: pick the most active incomplete course as Next Milestone
  const nextMilestone = useMemo(() => {
    const started = courseProgress
      .filter((c) => c.done > 0 && c.pct < 100)
      .sort((a, b) => b.pct - a.pct);
    return started[0] ?? courseProgress[0] ?? null;
  }, [courseProgress]);

  const earnedBadges = useMemo(
    () => courseProgress.filter((c) => c.pct >= 80),
    [courseProgress],
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const shareText = encodeURIComponent(
    `${displayName}'s Verified Proof-of-Work Profile on KarmoLabs (${doneLessons} lessons, ${mounted ? solvedExercises.length : 0} exercises solved)!`,
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Proof-of-Work Card */}
      <section className="viz-grid space-y-5 rounded-3xl border-2 border-[var(--brand)]/40 bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand)]/15 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--brand)]">
              <ShieldCheck className="h-3.5 w-3.5" /> KarmoLabs VERIFIED ID: {verificationId}
            </span>
            <h1 className="mt-2 text-3xl font-extrabold text-[var(--text)]">{displayName}</h1>
            <p className="text-sm font-semibold text-[var(--brand)]">{role}</p>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">{bio}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => void handleCopyLink()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-xs font-bold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{lang === "bn" ? "কপি হয়েছে!" : "Copied!"}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "লিংক কপি" : "Copy Link"}</span>
                </>
              )}
            </button>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-xs font-bold text-[var(--text)] hover:border-[var(--brand)]"
            >
              <Share2 className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
            >
              {lang === "bn" ? "প্রিন্ট / PDF" : "Print / PDF"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2 font-mono-code sm:grid-cols-4">
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="text-xl font-extrabold text-[var(--brand)]">
              {doneLessons}/{ALL_LESSONS.length}
            </div>
            <div className="font-sans text-[10px] text-[var(--text-muted)]">Lessons Done</div>
          </div>
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="text-xl font-extrabold text-amber-500">
              {mounted ? solvedExercises.length : 0}/{EXERCISES.length}
            </div>
            <div className="font-sans text-[10px] text-[var(--text-muted)]">Exercises Solved</div>
          </div>
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="text-xl font-extrabold text-fuchsia-500">
              {mounted ? mysterySolved.length : 0}
            </div>
            <div className="font-sans text-[10px] text-[var(--text-muted)]">Mystery Triage</div>
          </div>
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="inline-flex items-center gap-1 text-xl font-extrabold text-rose-500">
              <Flame className="h-4 w-4" /> {mounted ? currentStreak : 0}d
            </div>
            <div className="font-sans text-[10px] text-[var(--text-muted)]">Active Streak</div>
          </div>
        </div>
      </section>

      {/* Zeigarnik Effect: Next Incomplete Milestone Card */}
      {nextMilestone && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-500/35 bg-amber-500/8 p-5">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
              <Target className="h-3.5 w-3.5" />
              {lang === "bn" ? "পরবর্তী অসম্পূর্ণ মাইলস্টোন" : "Next Milestone (Open Loop)"}
            </p>
            <h2 className="text-base font-extrabold text-[var(--text)]">
              {nextMilestone.course.title[lang]} —{" "}
              <span className="font-mono-code text-[var(--brand)]">
                {nextMilestone.pct}%
              </span>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === "bn"
                ? `সার্টিফিকেশন আনলক করতে আর মাত্র ${nextMilestone.total - nextMilestone.done}টি লেসন বাকি!`
                : `Only ${nextMilestone.total - nextMilestone.done} lesson(s) left to finish this track!`}
            </p>
          </div>
          {nextMilestone.nextSlug && (
            <Link
              href={`/lessons/${nextMilestone.nextSlug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)]"
            >
              <span>{lang === "bn" ? "চালিয়ে যাও" : "Continue Learning"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </section>
      )}

      {/* Verified Certificate Badges */}
      <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold text-[var(--text)]">
            <Award className="h-5 w-5 text-amber-500" />
            {lang === "bn"
              ? "ভেরিফায়েড সার্টিফিকেট ও ব্যাজ"
              : "Verified Certificates & Badges"}
          </div>
          <Link
            href="/verify/LCS-2027-DEMO0001"
            className="text-xs font-bold text-[var(--brand)] hover:underline"
          >
            {lang === "bn" ? "ডেমো সার্টিফিকেট দেখো →" : "Preview sample certificate →"}
          </Link>
        </div>

        {earnedBadges.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {earnedBadges.map((b) => (
              <Link
                key={b.course.slug}
                href={`/courses/${b.course.slug}/exam`}
                className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 transition hover:border-amber-500"
              >
                <div>
                  <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                    <Sparkles className="h-3 w-3" /> Exam Ready
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[var(--text)]">
                    {b.course.title[lang]}
                  </p>
                </div>
                <span className="font-mono-code text-sm font-extrabold text-amber-600">
                  {b.pct}%
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)] p-4 text-xs text-[var(--text-muted)]">
            <span>
              {lang === "bn"
                ? "যেকোনো কোর্স ৮০% শেষ করে সার্টিফিকেশন এক্সাম পাস করলেই এখানে ভেরিফায়েড ব্যাজ যুক্ত হবে।"
                : "Reach 80% on any course and pass the anti-cheat exam to unlock verified badges here."}
            </span>
            <Link
              href="/courses"
              className="font-bold text-[var(--brand)] hover:underline"
            >
              {lang === "bn" ? "কোর্স বেছে নাও →" : "Pick a course →"}
            </Link>
          </div>
        )}
      </section>

      {/* Live Course Mastery Breakdown */}
      <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-center gap-2 font-bold text-[var(--text)]">
          <ShieldCheck className="h-5 w-5 text-[var(--brand)]" />
          {lang === "bn" ? "কোর্স অনুযায়ী দক্ষতা প্রমাণ" : "Course Mastery Breakdown"}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {courseProgress.slice(0, 12).map(({ course, done, total, pct }) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 transition hover:border-[var(--brand)]"
            >
              <div className="flex justify-between gap-2 text-xs font-bold">
                <span className="truncate text-[var(--text)]">{course.title[lang]}</span>
                <span className="font-mono-code text-[var(--brand)]">{pct}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-[var(--brand)] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-1 font-mono-code text-[10px] text-[var(--text-muted)]">
                {done}/{total} lessons
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Portfolio Projects */}
      <section className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-center gap-2 font-bold text-[var(--text)]">
          <FolderGit2 className="h-5 w-5 text-violet-500" />
          {lang === "bn" ? "পোর্টফোলিও প্রজেক্ট ও GitHub প্রমাণ" : "Portfolio Projects"}
        </div>
        <div className="space-y-2">
          {PORTFOLIO_PROJECTS.slice(0, 10).map((p) => {
            const done = mounted ? projectChecklist[p.slug]?.length ?? 0 : 0;
            const link = mounted ? projectLinks[p.slug] : "";
            return (
              <div
                key={p.slug}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`h-4 w-4 ${
                      done === p.deliverables.length
                        ? "text-emerald-500"
                        : "text-[var(--text-muted)] opacity-40"
                    }`}
                  />
                  <span className="font-bold text-[var(--text)]">{p.title[lang]}</span>
                  <span className="font-mono-code text-[var(--text-muted)]">
                    ({done}/{p.deliverables.length})
                  </span>
                </div>
                {link ? (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    GitHub <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <Link href="/projects" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                    {lang === "bn" ? "লিংক যোগ করো" : "Add link"}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
      {/* Hidden X share link for accessibility/reference */}
      <span className="sr-only">
        https://twitter.com/intent/tweet?text={shareText}&url={shareUrl}
      </span>
    </div>
  );
}
