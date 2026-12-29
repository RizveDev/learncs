"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Cpu,
  Flame,
  FlaskConical,
  FolderGit2,
  Languages,
  LayoutDashboard,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  UserCircle2,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { CourseMenuGroup } from "@/lib/navigation";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { Footer } from "./Footer";
import { SyncStatusBadge } from "./SyncStatusBadge";

// Heavy, route-conditional UI is split out of the global shell bundle:
// - SearchModal pulls in the full searchable content index.
// - CourseReaderSidebar pulls in the full course/lesson datasets.
const SearchModal = dynamic(
  () => import("./SearchModal").then((mod) => mod.SearchModal),
  { ssr: false }
);

const CourseReaderSidebar = dynamic(
  () => import("./CourseReaderSidebar").then((mod) => mod.CourseReaderSidebar),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-2 p-3" aria-hidden="true">
        <div className="h-8 animate-pulse rounded-lg bg-[var(--surface-alt)]" />
        <div className="h-8 animate-pulse rounded-lg bg-[var(--surface-alt)]" />
        <div className="h-24 animate-pulse rounded-lg bg-[var(--surface-alt)]" />
      </div>
    ),
  }
);

const COURSE_DOT_COLORS: Record<string, string> = {
  emerald: "bg-emerald-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
  blue: "bg-blue-500",
  cyan: "bg-cyan-500",
  rose: "bg-rose-500",
  fuchsia: "bg-fuchsia-500",
  teal: "bg-teal-500",
  indigo: "bg-indigo-500",
  slate: "bg-slate-400",
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

export function AppShell({
  children,
  courseMenuGroups,
}: {
  children: React.ReactNode;
  courseMenuGroups: CourseMenuGroup[];
}) {
  const { lang, toggleLang, theme, toggleTheme, currentStreak, profile, user, mounted } = useApp();
  const totalCourses = courseMenuGroups.reduce((sum, group) => sum + group.courses.length, 0);
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const coursesMenuRef = useRef<HTMLDivElement>(null);
  const sidebarDrawerRef = useRef<HTMLElement>(null);

  const showCourseSidebar =
    pathname.startsWith("/lessons/") ||
    (pathname.startsWith("/courses/") && pathname !== "/courses/");
  const isIdeFullScreen =
    pathname.startsWith("/practice/") && pathname !== "/practice/";
  const isCoursesActive = pathname === "/courses" || pathname.startsWith("/courses/");

  useFocusTrap(sidebarOpen && showCourseSidebar, sidebarDrawerRef, {
    onEscape: () => setSidebarOpen(false),
  });

  // Close transient navigation surfaces when navigating or opening a drawer.
  useEffect(() => {
    setMobileNavOpen(false);
    setCoursesMenuOpen(false);
    setSidebarOpen(false);
  }, [pathname]);

  // Lock background scroll while the mobile course drawer is open.
  useEffect(() => {
    if (!(sidebarOpen && showCourseSidebar)) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [sidebarOpen, showCourseSidebar]);

  // Keep native color-scheme synced with runtime theme toggles
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.style.colorScheme = theme;
  }, [theme, mounted]);

  // Global keyboard shortcuts: Ctrl/Cmd+K (Search) & [ (Focus Mode on /courses/[slug] & /lessons/*)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCoursesMenuOpen(false);
        setSearchOpen(true);
        return;
      }

      if (e.key === "Escape" && coursesMenuOpen) {
        setCoursesMenuOpen(false);
        return;
      }

      if (
        showCourseSidebar &&
        e.key === "[" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !isEditableTarget(e.target)
      ) {
        e.preventDefault();
        setSidebarCollapsed((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showCourseSidebar, coursesMenuOpen]);

  // Close Courses dropdown on outside click
  useEffect(() => {
    if (!coursesMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (coursesMenuRef.current && !coursesMenuRef.current.contains(e.target as Node)) {
        setCoursesMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [coursesMenuOpen]);

  const directNavAfterCourses = [
    { href: "/practice", icon: FlaskConical, bn: "প্র্যাকটিস", en: "Practice" },
    { href: "/projects", icon: FolderGit2, bn: "প্রজেক্ট", en: "Projects" },
    { href: "/dashboard", icon: LayoutDashboard, bn: "ড্যাশবোর্ড", en: "Dashboard" },
  ];

  const mobileNavItems = [
    { href: "/roles", icon: Briefcase, bn: "রোল", en: "Roles" },
    { href: "/courses", icon: BookOpen, bn: "কোর্স", en: "Courses" },
    ...directNavAfterCourses,
  ];

  const isRolesActive = pathname === "/roles" || pathname.startsWith("/roles/");

  return (
    <div className={`min-h-screen w-full flex flex-col bg-[var(--bg)] text-[var(--text)] ${lang === "bn" ? "font-bn" : ""}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-xl focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        {lang === "bn" ? "মূল কন্টেন্টে যাও" : "Skip to main content"}
      </a>
      {/* Single-row 56px sticky header */}
      <div className="sticky top-0 z-40">
        <header className="flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 px-3 sm:px-5 backdrop-blur-md">
          <div className="flex items-center gap-2 sm:gap-3">
            {showCourseSidebar ? (
              <>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] lg:hidden cursor-pointer"
                  aria-label={lang === "bn" ? "কোর্স আউটলাইন খুলুন" : "Open course outline"}
                >
                  <Menu className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((v) => !v)}
                  className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:border-emerald-500/70 hover:text-[var(--text)] lg:inline-flex cursor-pointer"
                  title={
                    sidebarCollapsed
                      ? lang === "bn"
                        ? "কোর্স আউটলাইন দেখাও ([)"
                        : "Show course outline ([)"
                      : lang === "bn"
                        ? "ফোকাস মোড (আউটলাইন লুকাও) ([)"
                        : "Focus mode (hide outline) ([)"
                  }
                  aria-label={
                    sidebarCollapsed
                      ? lang === "bn"
                        ? "কোর্স আউটলাইন দেখাও"
                        : "Show course outline"
                      : lang === "bn"
                        ? "কোর্স আউটলাইন লুকাও"
                        : "Hide course outline"
                  }
                >
                  {sidebarCollapsed ? (
                    <PanelLeftOpen className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <PanelLeftClose className="h-4 w-4" />
                  )}
                  <kbd className="hidden rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono-code text-[10px] xl:inline">
                    [
                  </kbd>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] md:hidden cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileNavOpen}
              >
                {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}

            <Link
              href="/"
              onClick={() => {
                setCoursesMenuOpen(false);
                setMobileNavOpen(false);
              }}
              className="flex items-center gap-2 font-extrabold tracking-tight"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                <Cpu className="h-4 w-4" />
              </span>
              <span className="text-base text-[var(--text)]">
                Learn<span className="text-emerald-700 dark:text-emerald-400">CS</span>
              </span>
            </Link>

            {/* Primary Desktop Navigation */}
            <nav className="ml-2 hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
              <Link
                href="/roles"
                onClick={() => setCoursesMenuOpen(false)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  isRolesActive
                    ? "bg-[var(--surface-alt)] text-emerald-700 dark:text-emerald-400"
                    : "text-[var(--text-muted)] hover:bg-[var(--surface-alt)]/70 hover:text-[var(--text)]"
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" />
                {lang === "bn" ? "রোল" : "Roles"}
              </Link>

              {/* Courses Mega-Dropdown Trigger */}
              <div className="relative" ref={coursesMenuRef}>
                <button
                  type="button"
                  onClick={() => setCoursesMenuOpen((open) => !open)}
                  aria-expanded={coursesMenuOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    isCoursesActive || coursesMenuOpen
                      ? "bg-[var(--surface-alt)] text-emerald-700 dark:text-emerald-400"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-alt)]/70 hover:text-[var(--text)]"
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "কোর্স" : "Courses"}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      coursesMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {coursesMenuOpen && (
                  <div
                    role="menu"
                    aria-label={lang === "bn" ? "সব কোর্স মেনু" : "All Courses Menu"}
                    className="absolute left-0 top-full mt-2 max-h-[75vh] w-[min(52rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl ring-1 ring-black/5 dark:ring-white/5"
                  >
                    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
                      {courseMenuGroups.map((group) => {
                        const groupCourses = group.courses;
                        return (
                          <div key={group.id} className="space-y-1.5">
                            <div className="px-2 font-mono-code text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                              {group.label[lang]}
                            </div>
                            <ul className="space-y-0.5">
                              {groupCourses.map((course) => {
                                const href = `/courses/${course.slug}`;
                                const active =
                                  pathname === href || pathname.startsWith(`${href}/`);
                                const lessonCount = course.lessonCount;
                                const dotColor =
                                  COURSE_DOT_COLORS[course.accent] ?? "bg-emerald-500";
                                return (
                                  <li key={course.slug}>
                                    <Link
                                      href={href}
                                      role="menuitem"
                                      onClick={() => setCoursesMenuOpen(false)}
                                      className={`group flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 transition ${
                                        active
                                          ? "bg-emerald-500/12 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200"
                                          : "text-[var(--text)] hover:bg-[var(--surface-alt)]"
                                      }`}
                                    >
                                      <div className="flex min-w-0 items-center gap-2.5">
                                        <span
                                          className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`}
                                          aria-hidden="true"
                                        />
                                        <div className="min-w-0">
                                          <div className="truncate text-xs font-bold leading-tight">
                                            {course.shortTitle}
                                          </div>
                                          <div className="truncate text-[11px] text-[var(--text-muted)]">
                                            {course.title[lang]}
                                          </div>
                                        </div>
                                      </div>
                                      <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--text-muted)]">
                                        {lessonCount}
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-alt)]/70 px-4 py-2.5">
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {lang === "bn"
                          ? `মোট ${totalCourses}টি স্ট্রাকচার্ড CS ও সিস্টেমস কোর্স`
                          : `${totalCourses} structured CS & Systems Engineering tracks`}
                      </span>
                      <Link
                        href="/courses"
                        role="menuitem"
                        onClick={() => setCoursesMenuOpen(false)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                      >
                        <span>
                          {lang === "bn"
                            ? `সব ${totalCourses}টি কোর্স দেখো`
                            : `View All ${totalCourses} Courses`}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {directNavAfterCourses.map((it) => {
                const Icon = it.icon;
                const active = pathname === it.href || pathname.startsWith(`${it.href}/`);
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    onClick={() => setCoursesMenuOpen(false)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[var(--surface-alt)] text-emerald-700 dark:text-emerald-400"
                        : "text-[var(--text-muted)] hover:bg-[var(--surface-alt)]/70 hover:text-[var(--text)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {it[lang]}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden lg:block">
              <SyncStatusBadge compact />
            </div>
            {mounted && currentStreak > 0 && (
              <Link
                href="/dashboard"
                className="hidden items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 font-mono-code text-xs font-bold text-amber-800 dark:text-amber-300 sm:inline-flex"
              >
                <Flame className="h-3.5 w-3.5" /> {currentStreak}d
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                setCoursesMenuOpen(false);
                setSearchOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs text-[var(--text-muted)] transition hover:border-emerald-500/60 hover:text-[var(--text)] cursor-pointer"
              aria-label="Search"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="hidden whitespace-nowrap rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono-code text-[10px] sm:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1.5 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500 cursor-pointer"
              title="Toggle Language"
              aria-label="Toggle Language"
            >
              <Languages className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "bn" ? "EN" : "বাং"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 text-[var(--text-muted)] transition hover:border-emerald-500/60 hover:text-[var(--text)] cursor-pointer"
              aria-label="Toggle Theme"
            >
              {mounted && theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <Link
              href={user ? `/u/${profile.username}` : "/auth"}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <UserCircle2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {user ? profile.displayName.split(" ")[0] : lang === "bn" ? "সাইন ইন" : "Sign In"}
              </span>
            </Link>
          </div>
        </header>

        {/* Mobile Nav Dropdown */}
        {mobileNavOpen && !showCourseSidebar && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-wrap gap-1.5 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 shadow-sm md:hidden"
          >
            {mobileNavItems.map((it) => {
              const Icon = it.icon;
              const active = pathname === it.href || pathname.startsWith(`${it.href}/`);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-emerald-700 text-white dark:bg-emerald-600"
                      : "bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {it[lang]}
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      <div className="flex w-full flex-1">
        {showCourseSidebar && !sidebarCollapsed && (
          <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block">
            <Suspense fallback={null}>
              <CourseReaderSidebar onNavigate={() => setSidebarOpen(false)} />
            </Suspense>
          </aside>
        )}

        {sidebarOpen && showCourseSidebar && (
          <div
            className="fixed inset-0 z-50 flex bg-black/55 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <aside
              ref={sidebarDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label={lang === "bn" ? "কোর্স আউটলাইন" : "Course Outline"}
              tabIndex={-1}
              className="flex h-full w-64 flex-col border-r border-[var(--border)] bg-[var(--surface)] shadow-xl outline-none"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                <span className="font-bold text-[var(--text)]">
                  {lang === "bn" ? "কোর্স আউটলাইন" : "Course Outline"}
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="rounded p-1 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
                  aria-label="Close sidebar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="min-h-0 flex-1">
                <Suspense fallback={null}>
                  <CourseReaderSidebar onNavigate={() => setSidebarOpen(false)} />
                </Suspense>
              </div>
            </aside>
          </div>
        )}

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
          {children}
        </main>
      </div>

      {!showCourseSidebar && !isIdeFullScreen && <Footer />}

      {searchOpen && (
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </div>
  );
}
