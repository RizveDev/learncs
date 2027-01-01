"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  FileJson,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Video,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { CertificateRecord } from "@/types/certification";
import { CertificateCard } from "@/components/CertificateCard";

export default function VerifyCertificatePage() {
  const params = useParams<{ code: string }>();
  const rawCode = typeof params?.code === "string" ? decodeURIComponent(params.code) : "";
  const { lang } = useApp();

  const [certificate, setCertificate] = useState<CertificateRecord | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [notFoundErr, setNotFoundErr] = useState<string | null>(null);
  const [lookupInput, setLookupInput] = useState<string>(rawCode);

  useEffect(() => {
    setLookupInput(rawCode);
    if (!rawCode) {
      setLoading(false);
      setNotFoundErr("Missing certificate code.");
      return;
    }

    let cancelled = false;
    setLoading(true);
    setNotFoundErr(null);

    fetch(`/api/certificates/verify/${encodeURIComponent(rawCode)}`)
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        if (!res.ok || !data) {
          setCertificate(null);
          setNotFoundErr(
            data?.error ||
              (lang === "bn"
                ? "এই কোডের কোনো ভেরিফায়েড সার্টিফিকেট পাওয়া যায়নি।"
                : "No verified certificate was found for this credential code."),
          );
          return;
        }
        const cert = (data.certificate ?? data) as CertificateRecord;
        setCertificate(cert);
      })
      .catch(() => {
        if (cancelled) return;
        setCertificate(null);
        setNotFoundErr(
          lang === "bn"
            ? "ভেরিফিকেশন সার্ভারের সাথে সংযোগ করা যায়নি।"
            : "Unable to contact the verification service.",
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [rawCode, lang]);

  const isRevoked = certificate?.status === "revoked";
  const isGold = certificate?.tier === "paid_live_interview";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text-muted)] transition hover:text-[var(--brand)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "কোর্সসমূহে ফিরে যাও" : "Back to Courses"}</span>
        </Link>

        {/* Quick lookup form */}
        <form
          action={`/verify/${encodeURIComponent(lookupInput.trim() || "LCS-2027-DEMO0001")}`}
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = lookupInput.trim();
            if (trimmed && typeof window !== "undefined") {
              window.location.href = `/verify/${encodeURIComponent(trimmed)}`;
            }
          }}
          className="flex items-center gap-2"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="LCS-2027-..."
              aria-label={lang === "bn" ? "সার্টিফিকেট কোড" : "Certificate code"}
              className="w-48 rounded-lg border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-8 pr-3 font-mono-code text-xs text-[var(--text)] outline-none focus:border-[var(--brand)]"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            {lang === "bn" ? "যাচাই করো" : "Verify"}
          </button>
        </form>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 text-[var(--text-muted)]">
          <RefreshCw className="h-5 w-5 animate-spin text-[var(--brand)]" />
          <span className="text-[15px] font-medium">
            {lang === "bn"
              ? "ক্রেডেনশিয়াল যাচাই করা হচ্ছে..."
              : "Verifying credential authenticity..."}
          </span>
        </div>
      )}

      {/* Not Found */}
      {!loading && !certificate && (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/[0.06] p-8 text-center space-y-4">
          <ShieldAlert className="mx-auto h-10 w-10 text-rose-500" />
          <h1 className="text-2xl font-bold text-[var(--text)]">
            {lang === "bn" ? "সার্টিফিকেট পাওয়া যায়নি" : "Credential Not Found"}
          </h1>
          <p className="mx-auto max-w-lg text-[14.5px] text-[var(--text-muted)]">
            {notFoundErr}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/verify/LCS-2027-DEMO0001"
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
            >
              {lang === "bn" ? "ডেমো সার্টিফিকেট দেখো" : "View Demo Certificate"}
            </Link>
            <Link
              href="/courses"
              className="rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)]"
            >
              {lang === "bn" ? "কোর্স ব্রাউজ করো" : "Browse Courses"}
            </Link>
          </div>
        </div>
      )}

      {/* Verified Certificate View */}
      {!loading && certificate && (
        <div className="space-y-6">
          {/* Verification Status Banner */}
          <div
            className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 ${
              isRevoked
                ? "border-rose-500/50 bg-rose-500/10"
                : isGold
                  ? "border-amber-500/50 bg-amber-500/10"
                  : "border-emerald-500/50 bg-emerald-500/10"
            }`}
          >
            <div className="flex items-start gap-3">
              {isRevoked ? (
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600 dark:text-rose-400" />
              ) : isGold ? (
                <Sparkles className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
              ) : (
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-bold text-[var(--text)]">
                    {isRevoked
                      ? lang === "bn"
                        ? "এই সার্টিফিকেটটি বাতিল (Revoked) করা হয়েছে"
                        : "This Credential Has Been Revoked"
                      : lang === "bn"
                        ? "ভেরিফায়েড LearnCS ক্রেডেনশিয়াল"
                        : "Verified LearnCS Credential"}
                  </h1>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-code text-xs font-bold ${
                      isRevoked
                        ? "bg-rose-600 text-white"
                        : isGold
                          ? "bg-amber-600 text-white"
                          : "bg-emerald-600 text-white"
                    }`}
                  >
                    {isRevoked ? "REVOKED" : "ACTIVE"}
                  </span>
                </div>
                <p className="text-[13.5px] text-[var(--text-muted)]">
                  {lang === "bn"
                    ? `ক্রেডেনশিয়াল আইডি: ${certificate.certCode} · প্রাপক: ${certificate.recipientName}`
                    : `Credential ID: ${certificate.certCode} · Issued to: ${certificate.recipientName}`}
                </p>
              </div>
            </div>

            <a
              href={`/api/certificates/verify/${encodeURIComponent(certificate.certCode)}?format=obv3`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <FileJson className="h-4 w-4" />
              <span>Open Badges 3.0 JSON-LD</span>
            </a>
          </div>

          {/* Printable Certificate Card */}
          <CertificateCard certificate={certificate} />

          {/* Verification Criteria & Details */}
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[var(--text)]">
              {lang === "bn"
                ? "ভেরিফিকেশন মানদণ্ড ও বিস্তারিত"
                : "Verification Criteria & Audit Trail"}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-[13.5px]">
              <div className="rounded-xl bg-[var(--surface-alt)]/60 p-4 space-y-1">
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  {lang === "bn" ? "সার্টিফিকেশন টিয়ার" : "Certification Tier"}
                </div>
                <div className="font-bold text-[var(--text)] flex items-center gap-1.5">
                  {isGold ? (
                    <>
                      <Video className="h-4 w-4 text-amber-500" />
                      <span>
                        {lang === "bn"
                          ? "টিয়ার ২ — লাইভ জুম ইন্টারভিউ (গোল্ড)"
                          : "Tier 2 — Live Zoom Interview (Gold)"}
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>
                        {lang === "bn"
                          ? "টিয়ার ১ — সার্ভার-ভেরিফায়েড অনলাইন এক্সাম"
                          : "Tier 1 — Server-Verified Online Exam"}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-[var(--surface-alt)]/60 p-4 space-y-1">
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  {lang === "bn" ? "এক্সাম স্কোর" : "Assessment Score"}
                </div>
                <div className="font-mono-code font-bold text-[var(--text)]">
                  {Math.round(certificate.scorePercent)}%{" "}
                  <span className="font-sans text-xs font-normal text-[var(--text-muted)]">
                    ({lang === "bn" ? "পাস মার্ক ≥৭৫%" : "Pass threshold ≥75%"})
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-[var(--surface-alt)]/60 p-4 space-y-1">
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  {lang === "bn" ? "কোর্স লিংক" : "Course Curriculum"}
                </div>
                <Link
                  href={`/courses/${certificate.courseSlug}`}
                  className="font-bold text-[var(--brand)] hover:underline"
                >
                  {certificate.courseTitle?.[lang] ?? certificate.courseSlug} →
                </Link>
              </div>
            </div>

            <ul className="space-y-2 text-[13.5px] text-[var(--text-muted)] border-t border-[var(--border)] pt-4">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>
                  {lang === "bn"
                    ? "সার্ভার-সাইড অ্যান্টি-চিট গ্রেডিং (প্রশ্নব্যাংকের উত্তর কখনো ব্রাউজারে পাঠানো হয় না) এবং র‍্যান্ডম অ-পুনরাবৃত্ত প্রশ্ন।"
                    : "Server-side anti-cheat grading (answer keys never exposed to the client) with randomized non-repeating question pools."}
                </span>
              </li>
              {isGold && (
                <li className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>
                    {lang === "bn"
                      ? "লাইভ জুম ১-অন-১ টেকনিক্যাল ইন্টারভিউয়ের মাধ্যমে বাস্তব কোডিং ও কনসেপচুয়াল দক্ষতা যাচাইকৃত।"
                      : "Hands-on technical depth independently verified via a live 1-on-1 Zoom engineering interview."}
                  </span>
                </li>
              )}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
