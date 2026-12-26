"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Cpu,
  Menu,
  Moon,
  Search,
  Sun,
  X,
  CheckCircle2,
  Languages,
  Sparkles,
  LayoutDashboard,
  FlaskConical,
  FolderGit2,
  UserCircle2,
  Flame,
  Briefcase,
  BookOpen,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { STAGES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { TOPIC_CATEGORIES } from "@/data/topics";
import { RichText } from "./RichText";
import { SearchModal } from "./SearchModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang, theme, toggleTheme, completedLessons, lessonStatus, currentStreak, profile, user, mounted } = useApp();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const showSidebar = pathname.startsWith("/lessons");
  const pct = mounted && ALL_LESSONS.length > 0
    ? Math.round((completedLessons.length / ALL_LESSONS.length) * 100)
    : 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navItems = [
    { href: "/roles", icon: Briefcase, bn: "রোল", en: "Roles" },
    { href: "/topics", icon: BookOpen, bn: "টপিক", en: "Topics" },
    { href: "/practice", icon: FlaskConical, bn: "প্র্যাকটিস", en: "Practice" },
    { href: "/projects", icon: FolderGit2, bn: "প্রজেক্ট", en: "Projects" },
    { href: "/dashboard", icon: LayoutDashboard, bn: "ড্যাশবোর্ড", en: "Dashboard" },
  ];

  // Collect any lessons in ALL_LESSONS not explicitly referenced in STAGES.lessonSlugs
  const stagedSlugs = new Set(STAGES.flatMap((s) => s.lessonSlugs));
  const extraLessons = ALL_LESSONS.filter((l) => !stagedSlugs.has(l.slug));

  const renderLessonLink = (slug: string) => {
    const lesson = ALL_LESSONS.find((l) => l.slug === slug);
    if (!lesson) return null;
    const active = pathname === `/lessons/${slug}`;
    const st = mounted ? lessonStatus[slug] : undefined;
    return (
      <li key={slug}>
        <Link
          href={`/lessons/${slug}`}
          onClick={() => setSidebarOpen(false)}
          className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
            active
              ? "bg-emerald-600 text-white shadow-sm"
              : "text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text)]"
          }`}
        >
          <span className="truncate"><RichText text={lesson.shortTitle[lang]} /></span>
          {st === "done" && <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${active ? "text-white" : "text-emerald-500"}`} />}
          {st === "learning" && <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />}
        </Link>
      </li>
    );
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="m-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span>{lang === "bn" ? "তোমার অগ্রগতি" : "Your Progress"}</span>
          <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
            {mounted ? completedLessons.length : 0}/{ALL_LESSONS.length}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border)]">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-8">
        {STAGES.map((stage) => {
          const stageLessons = ALL_LESSONS.filter((l) => l.stageId === stage.id);
          const mergedSlugs = Array.from(new Set([...stage.lessonSlugs, ...stageLessons.map((l) => l.slug)]));
          const hasLive = mergedSlugs.length > 0;

          return (
            <div key={stage.id}>
              <div className="mb-1 flex items-center justify-between px-2">
                <span className="font-mono-code text-[10px] font-bold tracking-wider text-[var(--text-muted)]">
                  {stage.code}
                </span>
                {!hasLive && stage.status === "coming-soon" && (
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold text-amber-600 dark:text-amber-400">
                    {lang === "bn" ? "শীঘ্রই" : "SOON"}
                  </span>
                )}
              </div>
              <div className="mb-1 px-2 text-xs font-bold leading-snug">{stage.title[lang]}</div>

              {hasLive ? (
                <ul className="space-y-0.5">
                  {mergedSlugs.map((slug) => renderLessonLink(slug))}
                </ul>
              ) : (
                <ul className="space-y-0.5 opacity-60">
                  {(stage.plannedLessons || []).map((p, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] text-[var(--text-muted)]">
                      <Sparkles className="h-3 w-3 shrink-0 text-amber-500/80" />
                      <span className="truncate">{p.title[lang]}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}

        {extraLessons.filter((l) => !STAGES.some((s) => s.id === l.stageId)).length > 0 && (
          <div>
            <div className="mb-1 px-2 font-mono-code text-[10px] font-bold tracking-wider text-[var(--text-muted)]">
              {lang === "bn" ? "আরও লেসন" : "MORE LESSONS"}
            </div>
            <ul className="space-y-0.5">
              {extraLessons
                .filter((l) => !STAGES.some((s) => s.id === l.stageId))
                .map((l) => renderLessonLink(l.slug))}
            </ul>
          </div>
        )}
      </nav>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col ${lang === "bn" ? "font-bn" : ""}`}>
      <div className="sticky top-0 z-40">
        {/* Primary Top Navbar */}
        <header className="flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 px-3 sm:px-4 backdrop-blur-md">
          <div className="flex items-center gap-2 sm:gap-3">
            {showSidebar ? (
              <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-1.5 hover:bg-[var(--surface-alt)] lg:hidden cursor-pointer" aria-label="Open lessons sidebar">
                <Menu className="h-5 w-5" />
              </button>
            ) : (
              <button onClick={() => setMobileNavOpen((v) => !v)} className="rounded-lg p-1.5 hover:bg-[var(--surface-alt)] md:hidden cursor-pointer" aria-label="Toggle navigation menu">
                {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}
            <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                <Cpu className="h-4 w-4" />
              </span>
              <span className="text-base">
                Sys<span className="text-emerald-600 dark:text-emerald-400">Learn</span>
              </span>
            </Link>

            <nav className="ml-2 hidden items-center gap-0.5 md:flex">
              {navItems.map((it) => {
                const Icon = it.icon;
                const active = pathname === it.href || pathname.startsWith(`${it.href}/`);
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      active ? "bg-[var(--surface-alt)] text-emerald-600 dark:text-emerald-400" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {it[lang]}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {mounted && currentStreak > 0 && (
              <Link href="/dashboard" className="hidden items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 font-mono-code text-xs font-bold text-amber-600 dark:text-amber-400 sm:inline-flex">
                <Flame className="h-3.5 w-3.5" /> {currentStreak}d
              </Link>
            )}

            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              aria-label="Search"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="hidden rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono-code text-[10px] sm:inline">Ctrl K</kbd>
            </button>

            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1.5 text-xs font-bold hover:border-emerald-500 cursor-pointer"
              title="Toggle Language"
              aria-label="Toggle Language"
            >
              <Languages className="h-3.5 w-3.5 text-emerald-500" />
              <span>{lang === "bn" ? "EN" : "বাং"}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              aria-label="Toggle Theme"
            >
              {mounted && theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <Link
              href={user ? `/u/${profile.username}` : "/auth"}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <UserCircle2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {user ? profile.displayName.split(" ")[0] : lang === "bn" ? "সাইন ইন" : "Sign In"}
              </span>
            </Link>
          </div>
        </header>

        {/* Mobile Nav Dropdown */}
        {mobileNavOpen && !showSidebar && (
          <nav className="flex flex-wrap gap-1.5 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2 md:hidden">
            {navItems.map((it) => {
              const Icon = it.icon;
              const active = pathname === it.href || pathname.startsWith(`${it.href}/`);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    active ? "bg-emerald-600 text-white" : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {it[lang]}
                </Link>
              );
            })}
          </nav>
        )}

        {/* W3Schools-style Quick-Topic Ribbon */}
        <div
          className="border-b border-[var(--border)] bg-[var(--surface-alt)]/95 backdrop-blur-md"
          aria-label={lang === "bn" ? "দ্রুত টপিক তালিকা" : "Quick Topic Ribbon"}
        >
          <div className="flex items-center gap-1 overflow-x-auto px-3 py-1.5 sm:px-4">
            <Link
              href="/topics"
              className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                pathname === "/topics"
                  ? "bg-emerald-600 text-white"
                  : "text-[var(--text)] hover:bg-[var(--surface)]"
              }`}
            >
              {lang === "bn" ? "সব টপিক" : "ALL"}
            </Link>
            <span className="mx-1 h-3.5 w-px shrink-0 bg-[var(--border)]" />
            {TOPIC_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href ?? `/topics?cat=${cat.id}`}
                className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                {cat.shortLabel}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1">
        {showSidebar && (
          <aside className="sticky top-[5.75rem] hidden h-[calc(100vh-5.75rem)] w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block">
            {SidebarContent}
          </aside>
        )}

        {sidebarOpen && showSidebar && (
          <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)}>
            <aside className="h-full w-72 border-r border-[var(--border)] bg-[var(--surface)] shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                <span className="font-bold">{lang === "bn" ? "সব টপিক" : "All Topics"}</span>
                <button onClick={() => setSidebarOpen(false)} className="rounded p-1 hover:bg-[var(--surface-alt)] cursor-pointer" aria-label="Close sidebar">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {SidebarContent}
            </aside>
          </div>
        )}

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
