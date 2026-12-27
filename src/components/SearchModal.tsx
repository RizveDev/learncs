"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ArrowRight,
  FlaskConical,
  FolderGit2,
  BookOpen,
  Briefcase,
  GraduationCap,
  ShieldAlert,
  FileCode2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ADR_LABS } from "@/data/adrLabs";
import { ALL_LESSONS } from "@/data/lessons";
import { COURSES, formatCourseDuration, getCourseStats } from "@/data/courses";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ROLES } from "@/data/roles";
import { WAR_ROOM_SCENARIOS } from "@/data/warRoom";
import { RichText } from "./RichText";

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang } = useApp();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const q = query.trim().toLowerCase();

  const roleHits = ROLES.filter(
    (r) =>
      !q ||
      `${r.title.bn} ${r.title.en} ${r.shortTitle.bn} ${r.shortTitle.en} ${r.tagline.en} ${r.category} ${r.slug}`
        .toLowerCase()
        .includes(q)
  ).slice(0, q ? 6 : 3);

  const courseHits = COURSES.filter(
    (c) =>
      !q ||
      `${c.title.bn} ${c.title.en} ${c.shortTitle} ${c.tagline.bn} ${c.tagline.en} ${c.description.bn} ${c.description.en} ${c.level} ${c.slug}`
        .toLowerCase()
        .includes(q)
  ).slice(0, q ? 6 : 4);

  const lessonHits = ALL_LESSONS.filter(
    (l) =>
      !q ||
      `${l.title.bn} ${l.title.en} ${l.shortTitle.bn} ${l.shortTitle.en} ${l.summary.en} ${l.slug}`
        .toLowerCase()
        .includes(q)
  ).slice(0, q ? 10 : 6);

  const warRoomHits = WAR_ROOM_SCENARIOS.filter(
    (s) =>
      !q ||
      `war-room war room incident outage ${s.code} ${s.severity} ${s.domain} ${s.slug} ${s.title.bn} ${s.title.en} ${s.alertSummary.bn} ${s.alertSummary.en}`
        .toLowerCase()
        .includes(q)
  ).slice(0, q ? 6 : 2);

  const adrHits = ADR_LABS.filter(
    (a) =>
      !q ||
      `adr architecture decision review staff principal ${a.code} ${a.domain} ${a.slug} ${a.title.bn} ${a.title.en} ${a.context.bn} ${a.context.en}`
        .toLowerCase()
        .includes(q)
  ).slice(0, q ? 4 : 2);

  const exHits = q
    ? EXERCISES.filter((e) =>
        `${e.title.bn} ${e.title.en} ${e.category} ${e.tier}`.toLowerCase().includes(q)
      ).slice(0, 5)
    : [];

  const projHits = q
    ? PORTFOLIO_PROJECTS.filter((p) =>
        `${p.title.bn} ${p.title.en} ${p.skills.join(" ")} ${p.tier}`.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const hasAny =
    roleHits.length > 0 ||
    courseHits.length > 0 ||
    lessonHits.length > 0 ||
    warRoomHits.length > 0 ||
    adrHits.length > 0 ||
    exHits.length > 0 ||
    projHits.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-16 sm:pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "bn"
                ? "খুঁজো: War-Room, ADR, .NET, Rust, MVCC, Big-O, SQL, RAG, OWASP..."
                : "Search: War-Room, ADR, .NET, Rust, MVCC, Big-O, SQL, RAG, OWASP..."
            }
            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 hover:bg-[var(--surface-alt)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[28rem] overflow-y-auto p-2 space-y-3">
          {!hasAny && (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              {lang === "bn" ? "কোনো ফলাফল পাওয়া যায়নি।" : "No matching results found."}
            </div>
          )}

          {roleHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "ক্যারিয়ার রোল" : "Job Roles"} ({roleHits.length})
              </div>
              {roleHits.map((role) => (
                <Link
                  key={role.slug}
                  href={role.status === "live" ? `/roles/${role.slug}` : "/roles"}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--surface-alt)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Briefcase className="h-4 w-4 shrink-0 text-blue-500" />
                    <div className="truncate">
                      <div className="flex items-center gap-2 truncate text-sm font-semibold">
                        <span className="truncate">{role.title[lang]}</span>
                        {role.status === "planned" && (
                          <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold text-amber-600 dark:text-amber-400">
                            {lang === "bn" ? "শীঘ্রই" : "SOON"}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {role.category} · {lang === "bn" ? "রোল রোডম্যাপ" : "Role Roadmap"}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              ))}
            </div>
          )}

          {courseHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "ইন্টারেক্টিভ কোর্স" : "Interactive Courses"} ({courseHits.length})
              </div>
              {courseHits.map((course) => {
                const stats = getCourseStats(course);
                return (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--surface-alt)]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GraduationCap className="h-4 w-4 shrink-0 text-cyan-500" />
                      <div className="truncate">
                        <div className="flex items-center gap-2 truncate text-sm font-semibold">
                          <span className="truncate">{course.title[lang]}</span>
                          <span className="shrink-0 rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-cyan-700 dark:text-cyan-300">
                            COURSE
                          </span>
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {course.level} · {stats.moduleCount}M · {stats.lessonCount}L · {formatCourseDuration(stats.totalMinutes, lang)}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </Link>
                );
              })}
            </div>
          )}

          {lessonHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "ইন্টারেক্টিভ লেসন" : "Lessons"} ({lessonHits.length})
              </div>
              {lessonHits.map((lesson) => (
                <Link
                  key={lesson.slug}
                  href={`/lessons/${lesson.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--surface-alt)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="h-4 w-4 shrink-0 text-emerald-500" />
                    <div className="truncate">
                      <div className="truncate text-sm font-semibold">{lesson.title[lang]}</div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Track {lesson.stageId} · {lesson.difficulty} · {lesson.readMinutes}m
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              ))}
            </div>
          )}

          {warRoomHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "প্রোডাকশন War-Room" : "Incident War-Rooms"} ({warRoomHits.length})
              </div>
              {warRoomHits.map((s) => (
                <Link
                  key={s.slug}
                  href={`/war-room/${s.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--surface-alt)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-rose-500" />
                    <div className="truncate">
                      <div className="flex items-center gap-2 truncate text-sm font-semibold">
                        <span className="truncate">
                          <RichText text={s.title[lang]} />
                        </span>
                        <span className="shrink-0 rounded bg-rose-500/15 px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-rose-700 dark:text-rose-300">
                          WAR-ROOM
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {s.code} · {s.severity} · {s.domain} · {s.estimatedMinutes}m
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              ))}
            </div>
          )}

          {adrHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "স্টাফ ADR রিভিউ" : "Staff ADR Reviews"} ({adrHits.length})
              </div>
              {adrHits.map((a) => (
                <Link
                  key={a.slug}
                  href={`/adr/${a.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--surface-alt)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileCode2 className="h-4 w-4 shrink-0 text-violet-500" />
                    <div className="truncate">
                      <div className="flex items-center gap-2 truncate text-sm font-semibold">
                        <span className="truncate">
                          <RichText text={a.title[lang]} />
                        </span>
                        <span className="shrink-0 rounded bg-violet-500/15 px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-violet-700 dark:text-violet-300">
                          ADR
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {a.code} · {a.domain} · {a.estimatedMinutes}m
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              ))}
            </div>
          )}

          {exHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "প্র্যাকটিস চ্যালেঞ্জ" : "Exercises"} ({exHits.length})
              </div>
              {exHits.map((ex) => (
                <Link
                  key={ex.id}
                  href="/practice"
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--surface-alt)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FlaskConical className="h-4 w-4 shrink-0 text-amber-500" />
                    <div className="truncate">
                      <div className="truncate text-sm font-semibold">{ex.title[lang]}</div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {ex.tier} · {ex.category}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              ))}
            </div>
          )}

          {projHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "পোর্টফোলিও প্রজেক্ট" : "Portfolio Projects"} ({projHits.length})
              </div>
              {projHits.map((p) => (
                <Link
                  key={p.slug}
                  href="/projects"
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--surface-alt)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FolderGit2 className="h-4 w-4 shrink-0 text-violet-500" />
                    <div className="truncate">
                      <div className="truncate text-sm font-semibold">{p.title[lang]}</div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {p.tier} · {p.estimatedHours}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
