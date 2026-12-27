"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Cpu,
  Menu,
  Moon,
  Search,
  Sun,
  X,
  Languages,
  LayoutDashboard,
  FlaskConical,
  FolderGit2,
  UserCircle2,
  Flame,
  Briefcase,
  BookOpen,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TOPIC_CATEGORIES } from "@/data/topics";
import { CourseReaderSidebar } from "./CourseReaderSidebar";
import { SearchModal } from "./SearchModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang, theme, toggleTheme, currentStreak, profile, user, mounted } = useApp();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const showSidebar = pathname.startsWith("/lessons");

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
    { href: "/courses", icon: BookOpen, bn: "কোর্স", en: "Courses" },
    { href: "/practice", icon: FlaskConical, bn: "প্র্যাকটিস", en: "Practice" },
    { href: "/projects", icon: FolderGit2, bn: "প্রজেক্ট", en: "Projects" },
    { href: "/dashboard", icon: LayoutDashboard, bn: "ড্যাশবোর্ড", en: "Dashboard" },
  ];

  return (
    <div className={`min-h-screen flex flex-col ${lang === "bn" ? "font-bn" : ""}`}>
      <div className="sticky top-0 z-40">
        {/* Primary Top Navbar */}
        <header className="flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 px-3 sm:px-4 backdrop-blur-md">
          <div className="flex items-center gap-2 sm:gap-3">
            {showSidebar ? (
              <>
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="rounded-lg p-1.5 hover:bg-[var(--surface-alt)] lg:hidden cursor-pointer"
                  aria-label={lang === "bn" ? "কোর্স আউটলাইন খুলুন" : "Open course outline"}
                >
                  <Menu className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setSidebarCollapsed((v) => !v)}
                  className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:border-emerald-500 hover:text-[var(--text)] lg:inline-flex cursor-pointer"
                  title={
                    sidebarCollapsed
                      ? lang === "bn"
                        ? "কোর্স আউটলাইন দেখাও"
                        : "Show course outline"
                      : lang === "bn"
                        ? "ফোকাস মোড (আউটলাইন লুকাও)"
                        : "Focus mode (hide outline)"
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
                </button>
              </>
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
                Learn<span className="text-emerald-600 dark:text-emerald-400">CS</span>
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
          aria-label={lang === "bn" ? "দ্রুত কোর্স তালিকা" : "Quick Course Ribbon"}
        >
          <div className="flex items-center gap-1 overflow-x-auto px-3 py-1.5 sm:px-4">
            <Link
              href="/courses"
              className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                pathname === "/courses"
                  ? "bg-emerald-600 text-white"
                  : "text-[var(--text)] hover:bg-[var(--surface)]"
              }`}
            >
              {lang === "bn" ? "সব কোর্স" : "ALL COURSES"}
            </Link>
            <span className="mx-1 h-3.5 w-px shrink-0 bg-[var(--border)]" />
            {TOPIC_CATEGORIES.map((cat) => {
              const targetHref = cat.href ?? `/courses/${cat.id}`;
              const isActive =
                pathname === targetHref ||
                (targetHref !== "/courses" && pathname.startsWith(`${targetHref}/`));
              return (
                <Link
                  key={cat.id}
                  href={targetHref}
                  className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide transition ${
                    isActive
                      ? "bg-emerald-600 text-white"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-emerald-600 dark:hover:text-emerald-400"
                  }`}
                >
                  {cat.shortLabel}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-1">
        {showSidebar && !sidebarCollapsed && (
          <aside className="sticky top-[5.75rem] hidden h-[calc(100vh-5.75rem)] w-72 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block">
            <Suspense fallback={null}>
              <CourseReaderSidebar onNavigate={() => setSidebarOpen(false)} />
            </Suspense>
          </aside>
        )}

        {sidebarOpen && showSidebar && (
          <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)}>
            <aside className="flex h-full w-72 flex-col border-r border-[var(--border)] bg-[var(--surface)] shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                <span className="font-bold">{lang === "bn" ? "কোর্স আউটলাইন" : "Course Outline"}</span>
                <button onClick={() => setSidebarOpen(false)} className="rounded p-1 hover:bg-[var(--surface-alt)] cursor-pointer" aria-label="Close sidebar">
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

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
