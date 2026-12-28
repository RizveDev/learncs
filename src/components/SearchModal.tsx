"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
  Clock,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { ADR_LABS } from "@/data/adrLabs";
import { ALL_LESSONS } from "@/data/lessons";
import { COURSES, formatCourseDuration, getCourseStats } from "@/data/courses";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ROLES } from "@/data/roles";
import { WAR_ROOM_SCENARIOS } from "@/data/warRoom";
import { RichText } from "./RichText";

const RECENT_SEARCHES_KEY = "syslearn_recent_searches";
const MAX_RECENT_SEARCHES = 6;

function loadRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string").slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const lowerText = text.toLowerCase();
  const lowerQuery = q.toLowerCase();
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let matchIndex = lowerText.indexOf(lowerQuery);
  let key = 0;
  while (matchIndex !== -1) {
    if (matchIndex > cursor) parts.push(text.slice(cursor, matchIndex));
    parts.push(
      <mark
        key={key++}
        className="rounded bg-emerald-500/25 px-0.5 text-inherit"
      >
        {text.slice(matchIndex, matchIndex + q.length)}
      </mark>
    );
    cursor = matchIndex + q.length;
    matchIndex = lowerText.indexOf(lowerQuery, cursor);
  }
  if (cursor < text.length) parts.push(text.slice(cursor));
  return <>{parts}</>;
}

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  useFocusTrap(open, dialogRef, {
    onEscape: onClose,
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    if (!open) return;
    setRecentSearches(loadRecentSearches());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const q = query.trim().toLowerCase();

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const roleHits = useMemo(
    () =>
      ROLES.filter(
        (r) =>
          !q ||
          `${r.title.bn} ${r.title.en} ${r.shortTitle.bn} ${r.shortTitle.en} ${r.tagline.en} ${r.category} ${r.slug}`
            .toLowerCase()
            .includes(q)
      ).slice(0, q ? 6 : 3),
    [q]
  );

  const courseHits = useMemo(
    () =>
      COURSES.filter(
        (c) =>
          !q ||
          `${c.title.bn} ${c.title.en} ${c.shortTitle} ${c.tagline.bn} ${c.tagline.en} ${c.description.bn} ${c.description.en} ${c.level} ${c.slug}`
            .toLowerCase()
            .includes(q)
      ).slice(0, q ? 6 : 4),
    [q]
  );

  const lessonHits = useMemo(
    () =>
      ALL_LESSONS.filter(
        (l) =>
          !q ||
          `${l.title.bn} ${l.title.en} ${l.shortTitle.bn} ${l.shortTitle.en} ${l.summary.en} ${l.slug}`
            .toLowerCase()
            .includes(q)
      ).slice(0, q ? 10 : 6),
    [q]
  );

  const warRoomHits = useMemo(
    () =>
      WAR_ROOM_SCENARIOS.filter(
        (s) =>
          !q ||
          `war-room war room incident outage ${s.code} ${s.severity} ${s.domain} ${s.slug} ${s.title.bn} ${s.title.en} ${s.alertSummary.bn} ${s.alertSummary.en}`
            .toLowerCase()
            .includes(q)
      ).slice(0, q ? 6 : 2),
    [q]
  );

  const adrHits = useMemo(
    () =>
      ADR_LABS.filter(
        (a) =>
          !q ||
          `adr architecture decision review staff principal ${a.code} ${a.domain} ${a.slug} ${a.title.bn} ${a.title.en} ${a.context.bn} ${a.context.en}`
            .toLowerCase()
            .includes(q)
      ).slice(0, q ? 4 : 2),
    [q]
  );

  const exHits = useMemo(
    () =>
      q
        ? EXERCISES.filter((e) =>
            `${e.title.bn} ${e.title.en} ${e.category} ${e.tier}`.toLowerCase().includes(q)
          ).slice(0, 5)
        : [],
    [q]
  );

  const projHits = useMemo(
    () =>
      q
        ? PORTFOLIO_PROJECTS.filter((p) =>
            `${p.title.bn} ${p.title.en} ${p.skills.join(" ")} ${p.tier}`.toLowerCase().includes(q)
          ).slice(0, 4)
        : [],
    [q]
  );

  const flatResults = useMemo(() => {
    const items: { key: string; href: string }[] = [];
    roleHits.forEach((role) =>
      items.push({
        key: `role:${role.slug}`,
        href: role.status === "live" ? `/roles/${role.slug}` : "/roles",
      })
    );
    courseHits.forEach((course) =>
      items.push({ key: `course:${course.slug}`, href: `/courses/${course.slug}` })
    );
    lessonHits.forEach((lesson) =>
      items.push({ key: `lesson:${lesson.slug}`, href: `/lessons/${lesson.slug}` })
    );
    warRoomHits.forEach((s) =>
      items.push({ key: `war:${s.slug}`, href: `/war-room/${s.slug}` })
    );
    adrHits.forEach((a) => items.push({ key: `adr:${a.slug}`, href: `/adr/${a.slug}` }));
    exHits.forEach((ex) => items.push({ key: `ex:${ex.id}`, href: "/practice" }));
    projHits.forEach((p) => items.push({ key: `proj:${p.slug}`, href: "/projects" }));
    return items;
  }, [roleHits, courseHits, lessonHits, warRoomHits, adrHits, exHits, projHits]);

  const indexByKey = useMemo(() => {
    const map = new Map<string, number>();
    flatResults.forEach((item, index) => map.set(item.key, index));
    return map;
  }, [flatResults]);

  const safeActiveIndex =
    flatResults.length > 0 ? ((activeIndex % flatResults.length) + flatResults.length) % flatResults.length : 0;

  useEffect(() => {
    const active = flatResults[safeActiveIndex];
    if (!active) return;
    optionRefs.current.get(active.key)?.scrollIntoView({ block: "nearest" });
  }, [flatResults, safeActiveIndex]);

  if (!open) return null;

  const hasAny = flatResults.length > 0;

  const recordRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    const next = [trimmed, ...recentSearches.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(
      0,
      MAX_RECENT_SEARCHES
    );
    setRecentSearches(next);
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
    } catch {}
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {}
  };

  const handleSelect = (href: string) => {
    recordRecentSearch(query);
    onClose();
    router.push(href);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (flatResults.length ? (prev + 1) % flatResults.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        flatResults.length ? (prev - 1 + flatResults.length) % flatResults.length : 0
      );
    } else if (event.key === "Enter") {
      const target = flatResults[safeActiveIndex];
      if (target) {
        event.preventDefault();
        handleSelect(target.href);
      }
    }
  };

  const linkProps = (key: string) => {
    const index = indexByKey.get(key) ?? 0;
    const isActive = index === safeActiveIndex;
    return {
      id: `search-option-${key.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
      href: flatResults[index]?.href ?? "/",
      ref: (node: HTMLAnchorElement | null) => {
        if (node) optionRefs.current.set(key, node);
        else optionRefs.current.delete(key);
      },
      onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        handleSelect(flatResults[index]?.href ?? "/");
      },
      onMouseEnter: () => setActiveIndex(index),
      "aria-selected": isActive,
      className: `flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition ${
        isActive
          ? "bg-[var(--surface-alt)] ring-1 ring-emerald-500/50"
          : "hover:bg-[var(--surface-alt)]"
      }`,
    } as const;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-16 sm:pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={lang === "bn" ? "সার্চ" : "Search"}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={
              lang === "bn"
                ? "খুঁজো: War-Room, ADR, .NET, Rust, MVCC, Big-O, SQL, RAG, OWASP..."
                : "Search: War-Room, ADR, .NET, Rust, MVCC, Big-O, SQL, RAG, OWASP..."
            }
            role="combobox"
            aria-expanded={hasAny}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={
              flatResults[safeActiveIndex]
                ? `search-option-${flatResults[safeActiveIndex].key.replace(/[^a-zA-Z0-9_-]/g, "-")}`
                : undefined
            }
            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 hover:bg-[var(--surface-alt)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!q && recentSearches.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] px-4 py-2.5">
            <span className="inline-flex items-center gap-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              <Clock className="h-3 w-3" />
              {lang === "bn" ? "সাম্প্রতিক সার্চ" : "Recent searches"}
            </span>
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text)] transition hover:border-emerald-500/60 cursor-pointer"
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              onClick={clearRecentSearches}
              className="ml-auto inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-semibold text-[var(--text-muted)] transition hover:text-rose-500 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              {lang === "bn" ? "মুছো" : "Clear"}
            </button>
          </div>
        )}

        <div className="space-y-3 p-2 max-h-[28rem] overflow-y-auto" id="search-results">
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
              {roleHits.map((role) => {
                const key = `role:${role.slug}`;
                return (
                  <a key={role.slug} {...linkProps(key)}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Briefcase className="h-4 w-4 shrink-0 text-blue-500" />
                      <div className="truncate">
                        <div className="flex items-center gap-2 truncate text-sm font-semibold">
                          <span className="truncate">
                            <Highlight text={role.title[lang]} query={query} />
                          </span>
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
                  </a>
                );
              })}
            </div>
          )}

          {courseHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "ইন্টারেক্টিভ কোর্স" : "Interactive Courses"} ({courseHits.length})
              </div>
              {courseHits.map((course) => {
                const stats = getCourseStats(course);
                const key = `course:${course.slug}`;
                return (
                  <a key={course.slug} {...linkProps(key)}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GraduationCap className="h-4 w-4 shrink-0 text-cyan-500" />
                      <div className="truncate">
                        <div className="flex items-center gap-2 truncate text-sm font-semibold">
                          <span className="truncate">
                            <Highlight text={course.title[lang]} query={query} />
                          </span>
                          <span className="shrink-0 rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-cyan-700 dark:text-cyan-300">
                            COURSE
                          </span>
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {course.level} · {stats.moduleCount}M · {stats.lessonCount}L ·{" "}
                          {formatCourseDuration(stats.totalMinutes, lang)}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </a>
                );
              })}
            </div>
          )}

          {lessonHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "ইন্টারেক্টিভ লেসন" : "Lessons"} ({lessonHits.length})
              </div>
              {lessonHits.map((lesson) => {
                const key = `lesson:${lesson.slug}`;
                return (
                  <a key={lesson.slug} {...linkProps(key)}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="h-4 w-4 shrink-0 text-emerald-500" />
                      <div className="truncate">
                        <div className="truncate text-sm font-semibold">
                          <Highlight text={lesson.title[lang]} query={query} />
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          Track {lesson.stageId} · {lesson.difficulty} · {lesson.readMinutes}m
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </a>
                );
              })}
            </div>
          )}

          {warRoomHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "প্রোডাকশন War-Room" : "Incident War-Rooms"} ({warRoomHits.length})
              </div>
              {warRoomHits.map((s) => {
                const key = `war:${s.slug}`;
                return (
                  <a key={s.slug} {...linkProps(key)}>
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
                  </a>
                );
              })}
            </div>
          )}

          {adrHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "স্টাফ ADR রিভিউ" : "Staff ADR Reviews"} ({adrHits.length})
              </div>
              {adrHits.map((a) => {
                const key = `adr:${a.slug}`;
                return (
                  <a key={a.slug} {...linkProps(key)}>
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
                  </a>
                );
              })}
            </div>
          )}

          {exHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "প্র্যাকটিস চ্যালেঞ্জ" : "Exercises"} ({exHits.length})
              </div>
              {exHits.map((ex) => {
                const key = `ex:${ex.id}`;
                return (
                  <a key={ex.id} {...linkProps(key)}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FlaskConical className="h-4 w-4 shrink-0 text-amber-500" />
                      <div className="truncate">
                        <div className="truncate text-sm font-semibold">
                          <Highlight text={ex.title[lang]} query={query} />
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {ex.tier} · {ex.category}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </a>
                );
              })}
            </div>
          )}

          {projHits.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "পোর্টফোলিও প্রজেক্ট" : "Portfolio Projects"} ({projHits.length})
              </div>
              {projHits.map((p) => {
                const key = `proj:${p.slug}`;
                return (
                  <a key={p.slug} {...linkProps(key)}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FolderGit2 className="h-4 w-4 shrink-0 text-violet-500" />
                      <div className="truncate">
                        <div className="truncate text-sm font-semibold">
                          <Highlight text={p.title[lang]} query={query} />
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {p.tier} · {p.estimatedHours}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface-alt)]/60 px-4 py-2 text-[10px] font-semibold text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono-code">↑↓</kbd>
            {lang === "bn" ? "নেভিগেট" : "Navigate"}
            <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono-code">Enter</kbd>
            {lang === "bn" ? "খোলো" : "Open"}
            <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono-code">Esc</kbd>
            {lang === "bn" ? "বন্ধ" : "Close"}
          </span>
          <span className="font-mono-code">{flatResults.length}</span>
        </div>
      </div>
    </div>
  );
}
