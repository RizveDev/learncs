"use client";

import React from "react";
import Link from "next/link";
import { Terminal, FlaskConical, FolderGit2, Compass, Briefcase, BookOpen } from "lucide-react";
import { useApp } from "@/context/AppContext";

const FOOTER_LINKS = [
  { href: "/courses", bn: "সব কোর্স", en: "ALL COURSES" },
  { href: "/roles", bn: "ক্যারিয়ার রোল", en: "CAREER ROLES" },
  { href: "/practice", bn: "প্র্যাকটিস IDE", en: "PRACTICE IDE" },
  { href: "/projects", bn: "গাইডেড প্রজেক্ট", en: "PROJECTS" },
  { href: "/roadmap", bn: "১১-ট্র্যাক রোডম্যাপ", en: "ROADMAP" },
  { href: "/dashboard", bn: "ড্যাশবোর্ড", en: "DASHBOARD" },
  { href: "/courses/c", bn: "C", en: "C TUTORIAL" },
  { href: "/courses/rust", bn: "Rust", en: "RUST TUTORIAL" },
  { href: "/courses/csharp-dotnet", bn: "C# & .NET", en: "C# / .NET" },
  { href: "/courses/backend-engineering-polyglot", bn: "ব্যাকএন্ড", en: "BACKEND" },
  { href: "/courses/devops-cloud-kubernetes", bn: "DevOps ও K8s", en: "DEVOPS & K8S" },
  { href: "/courses/postgresql-internals-dba", bn: "PostgreSQL", en: "POSTGRESQL" },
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
              Learn<span className="text-[var(--brand)]">CS</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{lang === "bn" ? "কোর্স লাইব্রেরি" : "Course Library"}</span>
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
            ? "LearnCS — সিস্টেমস, ব্যাকএন্ড, ডেটাবেস, DevOps ও সিকিউরিটির সহজ বাংলা ও ইংরেজি লার্নিং প্ল্যাটফর্ম।"
            : "LearnCS — Editorial, deep, bilingual learning for Systems, Backend, Databases, DevOps & Security."}
        </p>
        <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
          © {new Date().getFullYear()} LearnCS. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
