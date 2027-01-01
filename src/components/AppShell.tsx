"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Compass,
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
  ShieldCheck,
  Sun,
  Terminal,
  UserCircle2,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { CourseMenuGroup } from "@/lib/navigation";
import type { SiteConfigResponse, SiteSettings } from "@/types/cms";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { Footer } from "./Footer";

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
        <div className="h-8 animate-pulse rounded bg-[var(--surface-alt)]" />
        <div className="h-8 animate-pulse rounded bg-[var(--surface-alt)]" />
        <div className="h-24 animate-pulse rounded bg-[var(--surface-alt)]" />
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
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  const sidebarDrawerRef = useRef<HTMLElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/site-config")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SiteConfigResponse | null) => {
        if (!cancelled && data?.settings) {
          setSiteSettings(data.settings);
        }
      })
      .catch(() => {
        // Keep built-in defaults silently for zero layout shift
      });
    return () => {
      cancelled = true;
    };
  }, []);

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

  const primaryLinks = useMemo(() => {
    const defaults = [
      { href: "/roles", icon: Briefcase, bn: "ক্যারিয়ার রোল", en: "Roles" },
      { href: "/courses", icon: BookOpen, bn: "কোর্স", en: "Courses" },
      { href: "/practice", icon: FlaskConical, bn: "প্র্যাকটিস", en: "Practice" },
      { href: "/roadmap", icon: Compass, bn: "রোডম্যাপ", en: "Roadmap" },
      { href: "/projects", icon: FolderGit2, bn: "প্রজেক্ট", en: "Projects" },
      { href: "/services", icon: Wrench, bn: "সার্ভিসেস", en: "Services" },
      { href: "/mentorship", icon: Users, bn: "মেন্টরশিপ", en: "Mentorship" },
    ];
    const navItems = siteSettings?.navigation;
    if (!Array.isArray(navItems) || navItems.length === 0) {
      return defaults;
    }
    const iconByHref = new Map(defaults.map((d) => [d.href, d.icon]));
    const configured = [...navItems]
      .filter((item) => item.visible !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((item) => ({
        href: item.href,
        icon: iconByHref.get(item.href) ?? BookOpen,
        bn: item.bn,
        en: item.en,
      }));
    return configured.length > 0 ? configured : defaults;
  }, [siteSettings?.navigation]);

  const mobileLinks = useMemo(
    () => [
      { href: "/", icon: Home, bn: "হোম", en: "Home" },
      ...primaryLinks,
      { href: "/dashboard", icon: LayoutDashboard, bn: "ড্যাশবোর্ড", en: "Dashboard" },
      { href: "/admin", icon: ShieldCheck, bn: "অ্যাডমিন", en: "Admin" },
    ],
    [primaryLinks],
  );

  const totalCourseCount = courseMenuGroups.reduce((sum, g) => sum + g.courses.length, 0);

  const isMaintenanceBlocked =
    Boolean(siteSettings?.featureFlags?.maintenanceMode) &&
    !pathname.startsWith("/admin");

  if (isMaintenanceBlocked) {
    const siteName = siteSettings?.general?.siteName || "KarmoLabs";
    const supportEmail = siteSettings?.general?.supportEmail;
    return (
      <div
        className={`min-h-screen w-full flex items-center justify-center bg-[var(--bg)] px-4 py-12 text-[var(--text)] ${
          lang === "bn" ? "font-bn" : ""
        }`}
      >
        <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-lg space-y-5">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand)]/12 text-[var(--brand)]">
            <Wrench className="h-7 w-7" />
          </div>
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
              {lang === "bn" ? "মেইনটেন্যান্স মোড চালু আছে" : "SCHEDULED MAINTENANCE"}
            </span>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)]">
              {lang === "bn"
                ? `${siteName} এখন আপগ্রেড হচ্ছে`
                : `${siteName} Is Under Maintenance`}
            </h1>
            <p className="text-[14.5px] leading-relaxed text-[var(--text-muted)]">
              {lang === "bn"
                ? "আমরা প্ল্যাটফর্মের নতুন আপডেট ও কোর্স কন্টেন্ট প্রস্তুত করছি। খুব শীঘ্রই আবার স্বাভাবিকভাবে ফিরে আসব।"
                : "We are deploying platform improvements and fresh course content. We will be back online shortly."}
            </p>
            {supportEmail && (
              <p className="text-xs text-[var(--text-muted)]">
                {lang === "bn" ? "যোগাযোগ:" : "Contact:"}{" "}
                <a
                  href={`mailto:${supportEmail}`}
                  className="font-semibold text-[var(--brand)] hover:underline"
                >
                  {supportEmail}
                </a>
              </p>
            )}
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={toggleLang}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
            >
              {lang === "bn" ? "English" : "বাংলা"}
            </button>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "অ্যাডমিন লগইন" : "Admin Login"}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const announcement = siteSettings?.announcementBar;
  const showAnnouncement =
    !isIdeFullScreen &&
    Boolean(announcement?.enabled) &&
    !announcementDismissed &&
    Boolean(announcement?.text?.[lang] || announcement?.text?.en);

  return (
    <div
      className={`min-h-screen w-full flex flex-col bg-[var(--bg)] text-[var(--text)] ${
        lang === "bn" ? "font-bn" : ""
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded focus:bg-[var(--brand)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--on-brand)] focus:shadow-lg"
      >
        {lang === "bn" ? "মূল কন্টেন্টে যাও" : "Skip to main content"}
      </a>

      {/* Admin-Controlled Top Announcement Bar */}
      {showAnnouncement && announcement && (
        <div className="w-full border-b border-black/10 bg-[var(--brand)] px-4 py-2 text-[var(--on-brand)]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 text-xs sm:text-[13px]">
            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
              {(announcement.badge?.[lang] || announcement.badge?.en) && (
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                  {announcement.badge[lang] || announcement.badge.en}
                </span>
              )}
              <span className="font-medium">
                {announcement.text[lang] || announcement.text.en}
              </span>
              {announcement.href && (
                <Link
                  href={announcement.href}
                  className="inline-flex items-center gap-1 font-bold underline decoration-white/60 underline-offset-2 hover:decoration-white"
                >
                  <span>
                    {announcement.ctaLabel?.[lang] ||
                      announcement.ctaLabel?.en ||
                      (lang === "bn" ? "দেখো" : "Explore")}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
            <button
              type="button"
              onClick={() => setAnnouncementDismissed(true)}
              aria-label={lang === "bn" ? "বার্তা বন্ধ করো" : "Dismiss announcement"}
              className="shrink-0 rounded p-1 opacity-80 transition hover:bg-white/15 hover:opacity-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Single Calm Editorial Sticky Header (Stitch DESIGN.md) */}
      {!isIdeFullScreen && (
        <header className="sticky top-0 z-40 h-16 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
          <div className="mx-auto flex h-full w-full max-w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            {/* Left Cluster: Mobile/Sidebar Toggle + Brand + Editorial Nav */}
            <div className="flex items-center gap-3 lg:gap-7">
              {showCourseSidebar ? (
                <>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    className="rounded p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] lg:hidden cursor-pointer"
                    aria-label={lang === "bn" ? "কোর্স আউটলাইন খুলুন" : "Open course outline"}
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed((v) => !v)}
                    className="hidden items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:border-[var(--brand)] hover:text-[var(--text)] lg:inline-flex cursor-pointer"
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
                      <PanelLeftOpen className="h-4 w-4 text-[var(--brand)]" />
                    ) : (
                      <PanelLeftClose className="h-4 w-4" />
                    )}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setMobileNavOpen((v) => !v)}
                  className="rounded p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] md:hidden cursor-pointer"
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileNavOpen}
                >
                  {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              )}

              <Link href="/" className="flex shrink-0 items-center gap-2.5 text-[var(--text)]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[var(--brand)] text-[var(--on-brand)]">
                  <Terminal className="h-4 w-4" />
                </span>
                <span className="text-[19px] font-bold tracking-tight">
                  Karmo<span className="text-[var(--brand)]">Labs</span>
                </span>
              </Link>

              <nav
                aria-label="Primary Navigation"
                className="hidden items-center gap-5 md:flex"
              >
                {primaryLinks.map((item) => {
                  const active =
                    pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`whitespace-nowrap text-[14px] font-semibold transition-colors ${
                        active
                          ? "text-[var(--brand)]"
                          : "text-[var(--text-muted)] hover:text-[var(--brand)]"
                      }`}
                    >
                      {item[lang]}
                    </Link>
                  );
                })}
              </nav>

              {/* Categories Mega-Dropdown */}
              <div ref={categoriesRef} className="relative hidden xl:block">
                <button
                  type="button"
                  onClick={() => setCategoriesOpen((v) => !v)}
                  aria-expanded={categoriesOpen}
                  className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[12.5px] font-semibold text-[var(--text-muted)] transition hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "ক্যাটাগরি" : "Categories"}</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${
                      categoriesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {categoriesOpen && (
                  <div className="fixed inset-x-0 top-16 z-50 mx-auto w-full max-w-full px-4 sm:px-6 lg:px-8">
                    <div className="rounded-b-lg border border-t-0 border-[var(--border)] bg-[var(--surface)] px-5 py-6 shadow-lg">
                      <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-[var(--text)]">
                          {lang === "bn" ? "সব ক্যাটাগরি" : "Browse Categories"}
                        </h2>
                        <Link
                          href="/courses"
                          onClick={() => setCategoriesOpen(false)}
                          className="text-xs font-semibold text-[var(--brand)] hover:underline"
                        >
                          {lang === "bn"
                            ? `সব ${totalCourseCount}টি কোর্স →`
                            : `View all ${totalCourseCount} courses →`}
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
                        {courseMenuGroups.map((group) => (
                          <Link
                            key={group.id}
                            href={`/courses?group=${group.id}`}
                            onClick={() => setCategoriesOpen(false)}
                            className="group flex items-center justify-between rounded border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--text)] transition hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--on-brand)]"
                          >
                            <span className="truncate">{group.label[lang]}</span>
                            <span className="ml-2 shrink-0 rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono-code text-[11px] font-bold text-[var(--text-muted)] group-hover:bg-white/20 group-hover:text-white">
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

            {/* Right Cluster: Streak, Search, Lang, Theme, Auth */}
            <div className="flex items-center gap-2">
              {mounted && currentStreak > 0 && (
                <Link
                  href="/dashboard"
                  title={lang === "bn" ? "টানা শেখার দিন" : "Learning Streak"}
                  className="hidden items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1 font-mono-code text-[11px] font-bold text-[var(--accent-amber)] sm:inline-flex"
                >
                  <Flame className="h-3 w-3" />
                  {currentStreak}
                </Link>
              )}

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={lang === "bn" ? "সার্চ (Ctrl+K)" : "Search (Ctrl+K)"}
                className="inline-flex h-9 items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--brand)] hover:text-[var(--text)] cursor-pointer"
              >
                <Search className="h-3.5 w-3.5" />
                <kbd className="hidden font-mono-code text-[10px] sm:inline">⌘K</kbd>
              </button>

              <button
                type="button"
                onClick={toggleLang}
                aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখো"}
                className="inline-flex h-9 items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
              >
                <Languages className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{lang === "bn" ? "EN" : "বাংলা"}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  mounted && theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
              >
                {mounted && theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              {(user || process.env.NODE_ENV !== "production") && (
                <Link
                  href="/admin"
                  title={lang === "bn" ? "অ্যাডমিন প্যানেল" : "Admin Panel"}
                  aria-label={lang === "bn" ? "অ্যাডমিন প্যানেল" : "Admin Panel"}
                  className={`hidden h-9 w-9 items-center justify-center rounded border transition sm:inline-flex ${
                    pathname === "/admin" || pathname.startsWith("/admin/")
                      ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                </Link>
              )}

              <Link
                href={user ? `/u/${profile.username}` : "/auth"}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded border border-[var(--brand)] bg-[var(--brand)] px-3.5 text-[13px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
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
              className="flex flex-wrap gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-md md:hidden"
            >
              {mobileLinks.map((it) => {
                const Icon = it.icon;
                const active =
                  it.href === "/" ? pathname === "/" : pathname === it.href || pathname.startsWith(`${it.href}/`);
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                        : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--brand)]"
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
      )}

      <div className="flex w-full flex-1">
        {showCourseSidebar && !sidebarCollapsed && (
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-[290px] shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block">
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
                className="absolute right-2.5 top-2.5 z-20 rounded p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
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
