"use client";

import React from "react";
import Link from "next/link";
import { Terminal, FlaskConical, FolderGit2, Compass, Briefcase, BookOpen, Wrench, Users } from "lucide-react";
import { useApp } from "@/context/AppContext";

const FOOTER_LINKS = [
  { href: "/courses", bn: "সব কোর্স", en: "ACADEMY" },
  { href: "/services", bn: "সফটওয়্যার স্টুডিও", en: "STUDIO & SERVICES" },
  { href: "/playbook", bn: "প্লেবুক", en: "PLAYBOOK" },
  { href: "/war-room", bn: "ওয়ার-রুম", en: "WAR-ROOM" },
  { href: "/mentorship", bn: "মেন্টরশিপ", en: "MENTORSHIP" },
  { href: "/roles", bn: "ক্যারিয়ার রোল", en: "CAREER ROLES" },
  { href: "/practice", bn: "প্র্যাকটিস IDE", en: "PRACTICE IDE" },
  { href: "/projects", bn: "গাইডেড প্রজেক্ট", en: "PROJECTS" },
  { href: "/roadmap", bn: "রোডম্যাপ", en: "ROADMAP" },
  { href: "/dashboard", bn: "ড্যাশবোর্ড", en: "DASHBOARD" },
  { href: "/courses/c", bn: "C", en: "C TUTORIAL" },
  { href: "/courses/rust", bn: "Rust", en: "RUST TUTORIAL" },
  { href: "/courses/csharp-dotnet", bn: "C# & .NET", en: "C# / .NET" },
  { href: "/courses/system-design", bn: "System Design", en: "SYSTEM DESIGN" },
];

export function Footer() {
  const { lang } = useApp();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--tp-footer)] text-[var(--text)]">
      {/* Top Centered Editorial Links */}
      <div className="mx-auto w-full max-w-full px-4 sm:px-6 lg:px-8 pt-7 pb-6">
        <nav
          aria-label={lang === "bn" ? "ফুটার লিংক" : "Footer links"}
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.4px] text-[var(--text-muted)]"
        >
          {FOOTER_LINKS.map((item, idx) => (
            <React.Fragment key={item.href}>
              {idx > 0 && (
                <span className="select-none text-[var(--border)]" aria-hidden="true">
                  |
                </span>
              )}
              <Link href={item.href} className="transition hover:text-[var(--brand)]">
                {item[lang]}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Middle Brand & Quick Action Pills */}
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex w-full max-w-full flex-col items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-7 sm:flex-row">
          <Link href="/" className="inline-flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-[var(--brand)] text-[var(--on-brand)]">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="text-lg text-[var(--text)]">
              Karmo<span className="text-[var(--brand)]">Labs</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "একাডেমি" : "Academy"}</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <Wrench className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "স্টুডিও ও সার্ভিসেস" : "Studio & Services"}</span>
            </Link>
            <Link
              href="/mentorship"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <Users className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "মেন্টরশিপ" : "Mentorship"}</span>
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <FlaskConical className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "প্র্যাকটিস IDE" : "Practice IDE"}</span>
            </Link>
            <Link
              href="/roles"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <Briefcase className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "ক্যারিয়ার রোল" : "Career Roles"}</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "প্রজেক্ট" : "Projects"}</span>
            </Link>
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <Compass className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "রোডম্যাপ" : "Roadmap"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[var(--border)] bg-[var(--tp-footer-legal)] px-5 py-6 text-center">
        <p className="text-[13px] font-medium text-[var(--text-muted)]">
          {lang === "bn"
            ? "KarmoLabs — ইঞ্জিনিয়ারিং একাডেমি, সফটওয়্যার সলিউশন স্টুডিও এবং ভেরিফায়েড মেন্টরশিপ প্ল্যাটফর্ম।"
            : "KarmoLabs — Engineering Academy, Software Solutions Studio & Verified Mentorship."}
        </p>
        <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
          © {new Date().getFullYear()} KarmoLabs (karmolabs.com). All rights reserved.
        </p>
      </div>
    </footer>
  );
}
