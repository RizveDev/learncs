"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, Keyboard, Languages } from "lucide-react";
import { useApp } from "@/context/AppContext";

const CORE_COURSES = [
  { href: "/courses/c", bn: "C ল্যাঙ্গুয়েজ ও পয়েন্টার", en: "C Language & Pointers" },
  { href: "/courses/os-memory", bn: "OS ও মেমোরি ইন্টার্নালস", en: "OS & Memory Internals" },
  { href: "/courses/databases-sql", bn: "ডেটাবেস ও SQL ইঞ্জিন", en: "Databases & SQL" },
  { href: "/courses/csharp-dotnet", bn: "C# ও .NET কমপ্লিট", en: "C# & .NET Track" },
  { href: "/courses/rust", bn: "Rust ও সেফ সিস্টেমস", en: "Rust Systems Track" },
  { href: "/courses", bn: "সব ৩০টি কোর্স দেখো", en: "All 30 Courses" },
];

const PLATFORM_LINKS = [
  { href: "/roles", bn: "ক্যারিয়ার রোল রোডম্যাপ", en: "Career Roles" },
  { href: "/roadmap", bn: "মাস্টার রোডম্যাপ", en: "Master Roadmap" },
  { href: "/practice", bn: "প্র্যাকটিস ও ল্যাব", en: "Practice & Labs" },
  { href: "/projects", bn: "পোর্টফোলিও প্রজেক্ট", en: "Portfolio Projects" },
  { href: "/dashboard", bn: "অগ্রগতি ড্যাশবোর্ড", en: "Progress Dashboard" },
];

export function Footer() {
  const { lang } = useApp();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Bilingual Mission */}
          <div className="space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-2 font-extrabold tracking-tight">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                <Cpu className="h-4 w-4" />
              </span>
              <span className="text-base text-[var(--text)]">
                Learn<span className="text-emerald-700 dark:text-emerald-400">CS</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              {lang === "bn"
                ? "বাংলা + English দ্বিভাষিক ভিজ্যুয়াল লার্নিং প্ল্যাটফর্ম — একদম বেসিক থেকে সিস্টেমস, OS, ডেটাবেস, আর্কিটেকচার ও AI সিকিউরিটি মাস্টারি পর্যন্ত।"
                : "Bilingual (বাংলা + English) visual computer science & systems engineering platform — built for deep mastery from first principles to production."}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted)]">
              <Languages className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>বাংলা + English</span>
            </div>
          </div>

          {/* Column 2: Core Courses */}
          <div className="space-y-3">
            <h2 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--text)]">
              {lang === "bn" ? "মূল কোর্সসমূহ" : "Core Courses"}
            </h2>
            <ul className="space-y-2 text-xs">
              {CORE_COURSES.map((item) => {
                const isAll = item.href === "/courses";
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 transition ${
                        isAll
                          ? "font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                          : "text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span>{item[lang]}</span>
                      {isAll && <ArrowUpRight className="h-3.5 w-3.5" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Platform */}
          <div className="space-y-3">
            <h2 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--text)]">
              {lang === "bn" ? "প্ল্যাটফর্ম" : "Platform"}
            </h2>
            <ul className="space-y-2 text-xs">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-muted)] transition hover:text-[var(--text)]"
                  >
                    {item[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Shortcuts & Bilingual Study Note */}
          <div className="space-y-3">
            <h2 className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--text)]">
              <Keyboard className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "bn" ? "শর্টকাট ও স্টাডি নোট" : "Shortcuts & Study"}</span>
            </h2>
            <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">
                  {lang === "bn" ? "দ্রুত সার্চ" : "Quick Search"}
                </span>
                <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--text)]">
                  Ctrl+K
                </kbd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">
                  {lang === "bn" ? "লেসন ফোকাস মোড" : "Lesson Focus Mode"}
                </span>
                <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--text)]">
                  [
                </kbd>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
              {lang === "bn"
                ? "যেকোনো সময় উপরের EN/বাং বাটনে ক্লিক করে ভাষা বদলানো যায় — প্রগ্রেস ব্রাউজারে অটো-সেভ থাকে।"
                : "Switch seamlessly between বাংলা and English anytime from the navbar — your progress saves automatically."}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} LearnCS ·{" "}
            {lang === "bn"
              ? "কম্পিউটার সায়েন্স ও সিস্টেমস ইঞ্জিনিয়ারিংয়ের জন্য নির্মিত"
              : "Built for deep Computer Science & Systems Engineering"}
          </p>
          <p className="font-mono-code text-[10px] uppercase tracking-wider">
            C · Rust · C# · OS · Databases · Security
          </p>
        </div>
      </div>
    </footer>
  );
}
