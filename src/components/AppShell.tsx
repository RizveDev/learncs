"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  Compass,
  Cpu,
  Flame,
  FlaskConical,
  FolderGit2,
  Home,
  Languages,
  LayoutDashboard,
  LayoutGrid,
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
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const sidebarDrawerRef = useRef<HTMLElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  const showCourseSidebar =
    pathname.startsWith("/lessons/") ||
    (pathname.startsWith("/courses/") && pathname !== "/courses/");
  const isIdeFullScreen =
    pathname.startsWith("/practice/") && pathname !== "/practice/";

  useFocusTrap(sidebarOpen && showCourseSidebar, sidebarDrawerRef, {
    onEscape: () => setSidebarOpen(false),
  });

  useEffect(() => {
    setMobileNavOpen(false);
    setSidebarOpen(false);
    setCategoriesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!categoriesOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (categoriesRef.current && !categoriesRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCategoriesOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [categoriesOpen]);

  useEffect(() => {
    if (!(sidebarOpen && showCourseSidebar)) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [sidebarOpen, showCourseSidebar]);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.style.colorScheme = theme;
  }, [theme, mounted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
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
  }, [showCourseSidebar]);

  const topbarLinks = [
    { href: "/", icon: Home, bn: "হোম", en: "Home" },
    { href: "/courses", icon: BookOpen, bn: "টিউটোরিয়াল লাইব্রেরি", en: "Tutorial Library" },
    { href: "/practice", icon: FlaskConical, bn: "প্র্যাকটিস কোড", en: "Practice Code" },
    { href: "/roles", icon: Briefcase, bn: "ক্যারিয়ার রোল", en: "Career Roles" },
    { href: "/projects", icon: FolderGit2, bn: "প্রজেক্ট ল্যাব", en: "Guided Projects" },
    { href: "/roadmap", icon: Compass, bn: "রোডম্যাপ", en: "Roadmap" },
    { href: "/dashboard", icon: LayoutDashboard, bn: "ড্যাশবোর্ড", en: "Dashboard" },
  ];

  const isCoursesActive = pathname === "/courses" || pathname.startsWith("/courses/");
  const isPracticeActive = pathname === "/practice" || pathname.startsWith("/practice/");
  const isRolesActive = pathname === "/roles" || pathname.startsWith("/roles/");

  return (
    <div
      className={`min-h-screen w-full flex flex-col bg-[var(--bg)] text-[var(--text)] ${
        lang === "bn" ? "font-bn" : ""
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-lg focus:bg-[#40a944] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        {lang === "bn" ? "মূল কন্টেন্টে যাও" : "Skip to main content"}
      </a>

      {/* Tier 1: Authentic TutorialsPoint Black Utility Topbar (.tp-topbar) */}
      {!isIdeFullScreen && (
        <div className="w-full bg-[var(--tp-topbar)] text-white">
          <div className="mx-auto flex h-10 max-w-[1413px] items-center justify-between gap-4 px-3 sm:px-5">
            <nav
              aria-label={lang === "bn" ? "কুইক লিংক" : "Utility navigation"}
              className="flex items-center gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {topbarLinks.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-medium transition hover:text-[#ffd700] ${
                      active ? "text-[#40a944]" : "text-white/95"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item[lang]}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2.5">
              {mounted && currentStreak > 0 && (
                <span
                  title={lang === "bn" ? "টানা শেখার দিন" : "Learning Streak"}
                  className="hidden items-center gap-1 rounded bg-white/10 px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#ffd700] sm:inline-flex"
                >
                  <Flame className="h-3 w-3" />
                  {currentStreak}
                </span>
              )}

              <button
                type="button"
                onClick={toggleLang}
                aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখো"}
                className="inline-flex h-7 items-center gap-1 rounded bg-white/10 px-2 text-[11.5px] font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "EN" : "বাং"}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  mounted && theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
                }
                className="inline-flex h-7 w-7 items-center justify-center rounded bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
              >
                {mounted && theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tier 2: Authentic Sticky White TutorialsPoint Main Header (.tp-header) */}
      <header className="sticky top-0 z-40 h-[62px] border-b border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div
          className={`mx-auto flex h-full items-center justify-between gap-3 px-3 sm:px-5 ${
            showCourseSidebar ? "max-w-full sm:px-6" : "max-w-[1400px]"
          }`}
        >
          {/* Left Cluster: Logo + Categories Dropdown */}
          <div className="flex items-center gap-3 sm:gap-6">
            {showCourseSidebar ? (
              <>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="rounded-md p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] lg:hidden cursor-pointer"
                  aria-label={lang === "bn" ? "কোর্স আউটলাইন খুলুন" : "Open course outline"}
                >
                  <Menu className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((v) => !v)}
                  className="hidden items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:border-[#40a944] hover:text-[var(--text)] lg:inline-flex cursor-pointer"
                  title={
                    sidebarCollapsed
                      ? lang === "bn"
                        ? "কোর্স আউটলাইন দেখাও ([)"
                        : "Show course outline ([)"
                      : lang === "bn"
                        ? "ফোকাস মোড ([)"
                        : "Focus mode ([)"
                  }
                >
                  {sidebarCollapsed ? (
                    <PanelLeftOpen className="h-4 w-4 text-[#40a944]" />
                  ) : (
                    <PanelLeftClose className="h-4 w-4" />
                  )}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                className="rounded-md p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] md:hidden cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileNavOpen}
              >
                {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}

            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 font-extrabold tracking-tight"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#40a944] text-white shadow-sm">
                <Cpu className="h-5 w-5" />
              </span>
              <span className="text-[20px] leading-none text-[#1a1a1a] dark:text-white">
                Learn<span className="text-[#40a944]">CS</span>
              </span>
            </Link>

            {/* Categories Dropdown Trigger (.tp-categories-btn) */}
            <div ref={categoriesRef} className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setCategoriesOpen((v) => !v)}
                aria-expanded={categoriesOpen}
                className="inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[14px] font-medium text-[var(--text)] transition hover:text-[#40a944] cursor-pointer"
              >
                <LayoutGrid className="h-[18px] w-[18px] text-[var(--text-muted)]" />
                <span>{lang === "bn" ? "ক্যাটাগরি" : "Categories"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[var(--text-muted)] transition-transform ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {categoriesOpen && (
                <div className="fixed inset-x-0 top-[102px] z-50 mx-auto max-w-[1400px] px-4 sm:px-5">
                  <div className="rounded-b-lg border border-t-0 border-[var(--border)] bg-[var(--surface)] px-5 py-7 shadow-[0_6px_24px_rgba(0,0,0,0.12)]">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-sm font-bold text-[var(--text)]">
                        {lang === "bn" ? "সব ক্যাটাগরি" : "Browse Categories"}
                      </h2>
                      <Link
                        href="/courses"
                        onClick={() => setCategoriesOpen(false)}
                        className="text-xs font-semibold text-[#40a944] hover:underline"
                      >
                        {lang === "bn" ? "সব ৩০টি কোর্স →" : "View all 30 courses →"}
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-3 xl:grid-cols-4">
                      {courseMenuGroups.map((group) => (
                        <Link
                          key={group.id}
                          href={`/courses?group=${group.id}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="group flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-[13.5px] font-medium text-[var(--text)] transition hover:-translate-y-0.5 hover:border-[#40a944] hover:bg-[#40a944] hover:text-white"
                        >
                          <span className="truncate">{group.label[lang]}</span>
                          <span className="ml-2 shrink-0 rounded bg-black/5 px-1.5 py-0.5 font-mono-code text-[11px] font-bold text-[var(--text-muted)] group-hover:bg-white/20 group-hover:text-white dark:bg-white/10">
                            {group.courses.length}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Cluster: Mint Pill + Green-Icon Nav Links + Search + #40a944 Login CTA */}
          <div className="flex items-center gap-2 sm:gap-5">
            <SyncStatusBadge />

            {/* Signature TutorialsPoint Mint Pill (.tp-ai-btn) */}
            <Link
              href="/roadmap"
              className="hidden h-8 items-center gap-1.5 rounded-full border border-[#40a944] bg-[#eef8ef] px-3.5 text-[13px] font-semibold text-[#2f8a33] transition hover:bg-[#40a944] hover:text-white dark:bg-[#1d311f] dark:text-[#6fcf73] dark:hover:bg-[#40a944] dark:hover:text-white lg:inline-flex"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "রোডম্যাপ" : "Roadmap"}</span>
            </Link>

            <nav className="hidden items-center gap-5 md:flex" aria-label="Main navigation">
              <Link
                href="/courses"
                className={`inline-flex items-center gap-1.5 text-[14px] font-medium transition hover:text-[#40a944] ${
                  isCoursesActive ? "font-semibold text-[#40a944]" : "text-[var(--text)]"
                }`}
              >
                <BookOpen className="h-4 w-4 text-[#40a944]" />
                <span>{lang === "bn" ? "কোর্স" : "Tutorials"}</span>
              </Link>

              <Link
                href="/practice"
                className={`inline-flex items-center gap-1.5 text-[14px] font-medium transition hover:text-[#40a944] ${
                  isPracticeActive ? "font-semibold text-[#40a944]" : "text-[var(--text)]"
                }`}
              >
                <FlaskConical className="h-4 w-4 text-[#40a944]" />
                <span>{lang === "bn" ? "প্র্যাকটিস" : "Practice"}</span>
              </Link>

              <Link
                href="/roles"
                className={`hidden items-center gap-1.5 text-[14px] font-medium transition hover:text-[#40a944] xl:inline-flex ${
                  isRolesActive ? "font-semibold text-[#40a944]" : "text-[var(--text)]"
                }`}
              >
                <Briefcase className="h-4 w-4 text-[#40a944]" />
                <span>{lang === "bn" ? "রোল" : "Roles"}</span>
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={lang === "bn" ? "সার্চ (Ctrl+K)" : "Search (Ctrl+K)"}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[#40a944] hover:text-[var(--text)] cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="hidden font-mono-code text-[10px] sm:inline">Ctrl K</kbd>
            </button>

            {/* Authentic TutorialsPoint Rectangular Emerald CTA (.tp-login-btn) */}
            <Link
              href={user ? `/u/${profile.username}` : "/auth"}
              className="inline-flex h-9 items-center gap-1.5 rounded-[6px] bg-[#40a944] px-4 text-[13.5px] font-semibold text-white transition hover:bg-[#369b3d]"
            >
              <UserCircle2 className="h-4 w-4" />
              <span className="hidden sm:inline">
                {user ? profile.displayName.split(" ")[0] : lang === "bn" ? "লগ ইন" : "Login"}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && !showCourseSidebar && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-wrap gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-3 shadow-md md:hidden"
          >
            {topbarLinks.map((it) => {
              const Icon = it.icon;
              const active =
                it.href === "/" ? pathname === "/" : pathname === it.href || pathname.startsWith(`${it.href}/`);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-[#40a944] bg-[#40a944] text-white"
                      : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[#40a944]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {it[lang]}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <div className="flex w-full flex-1">
        {showCourseSidebar && !sidebarCollapsed && (
          <aside className="sticky top-[62px] hidden h-[calc(100vh-62px)] w-[290px] shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block">
            <Suspense fallback={null}>
              <CourseReaderSidebar onNavigate={() => setSidebarOpen(false)} />
            </Suspense>
          </aside>
        )}

        {showCourseSidebar && sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
            <aside
              ref={sidebarDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label={lang === "bn" ? "কোর্স আউটলাইন" : "Course Outline"}
              className="relative z-10 flex h-full w-80 max-w-[86vw] flex-col bg-[var(--surface)] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label={lang === "bn" ? "বন্ধ করো" : "Close sidebar"}
                className="absolute right-2.5 top-2.5 z-20 rounded-md p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <Suspense fallback={null}>
                <CourseReaderSidebar onNavigate={() => setSidebarOpen(false)} />
              </Suspense>
            </aside>
          </div>
        )}

        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 overflow-x-clip focus:outline-none"
        >
          {children}
        </main>
      </div>

      {!isIdeFullScreen && <Footer />}

      {searchOpen && (
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </div>
  );
}
