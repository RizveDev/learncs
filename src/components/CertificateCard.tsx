"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileJson,
  Printer,
  ShieldCheck,
  Sparkles,
  Video,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export interface CertificateCardData {
  id?: string;
  certCode: string;
  recipientName: string;
  courseSlug: string;
  courseTitle?: string | { bn: string; en: string };
  tier: "free_exam" | "paid_live_interview";
  scorePercent?: number | null;
  interviewerName?: string | null;
  interviewNotes?: string | null;
  zoomVerifiedAt?: string | null;
  status: "active" | "revoked";
  revokeReason?: string | null;
  issuedAt: string;
}

interface CertificateCardProps {
  certificate: CertificateCardData;
  showActions?: boolean;
  verifyBaseUrl?: string;
}

/**
 * Deterministic 21x21 QR-style verification matrix SVG (zero external APIs).
 * Includes authentic 7x7 finder patterns in three corners + timing patterns
 * + deterministic FNV-1a bit matrix seeded from the verification URL & code.
 */
function VerificationQrSvg({
  value,
  isGold,
}: {
  value: string;
  isGold: boolean;
}) {
  const size = 21;

  const matrix = useMemo(() => {
    const grid: boolean[][] = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => false),
    );
    const reserved: boolean[][] = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => false),
    );

    const drawFinder = (r0: number, c0: number) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          reserved[rr][cc] = true;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = inOuter && (isBorder || isCenter);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      reserved[6][i] = true;
      grid[6][i] = i % 2 === 0;
      reserved[i][6] = true;
      grid[i][6] = i % 2 === 0;
    }

    // Deterministic hash stream seeded by value
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < value.length; i++) {
      const ch = value.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= ch + i * 31;
      h2 = Math.imul(h2, 0x85ebca6b);
    }

    let state = (h1 ^ h2) >>> 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (reserved[r][c]) continue;
        // xorshift32
        state ^= state << 13;
        state ^= state >>> 17;
        state ^= state << 5;
        grid[r][c] = ((state >>> 0) & 1) === 1;
      }
    }

    return grid;
  }, [value]);

  const fill = isGold ? "#78350f" : "#00391f";

  return (
    <svg
      viewBox={`0 0 ${size + 2} ${size + 2}`}
      className="h-20 w-20 sm:h-24 sm:w-24 rounded-lg border border-black/10 bg-white p-1 shadow-xs"
      role="img"
      aria-label={`Verification code matrix for ${value}`}
    >
      <rect x="0" y="0" width={size + 2} height={size + 2} fill="#ffffff" />
      {matrix.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c + 1}
              y={r + 1}
              width="1"
              height="1"
              fill={fill}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

function formatDisplayDate(iso: string, lang: "bn" | "en"): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  try {
    return date.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function CertificateCard({
  certificate,
  showActions = true,
  verifyBaseUrl,
}: CertificateCardProps) {
  const { lang } = useApp();
  const [copied, setCopied] = useState(false);

  const isGold = certificate.tier === "paid_live_interview";
  const isRevoked = certificate.status === "revoked";

  const courseTitleText = useMemo(() => {
    if (!certificate.courseTitle) return certificate.courseSlug;
    if (typeof certificate.courseTitle === "string") return certificate.courseTitle;
    return certificate.courseTitle[lang] || certificate.courseTitle.en;
  }, [certificate.courseTitle, certificate.courseSlug, lang]);

  const verifyPath = `/verify/${encodeURIComponent(certificate.certCode)}`;
  const fullVerifyUrl = useMemo(() => {
    if (verifyBaseUrl) {
      return `${verifyBaseUrl.replace(/\/$/, "")}${verifyPath}`;
    }
    if (typeof window !== "undefined") {
      return `${window.location.origin}${verifyPath}`;
    }
    return `https://learncs.dev${verifyPath}`;
  }, [verifyBaseUrl, verifyPath]);

  const linkedinUrl = useMemo(() => {
    const dt = new Date(certificate.issuedAt);
    const issueYear = Number.isNaN(dt.getTime())
      ? new Date().getFullYear()
      : dt.getFullYear();
    const issueMonth = Number.isNaN(dt.getTime())
      ? new Date().getMonth() + 1
      : dt.getMonth() + 1;

    const certName = isGold
      ? `${courseTitleText} — Pro Gold Live-Interview Certificate`
      : `${courseTitleText} — Verified Course Certificate`;

    const params = new URLSearchParams({
      startTask: "CERTIFICATION_NAME",
      name: certName,
      organizationName: "LearnCS",
      issueYear: String(issueYear),
      issueMonth: String(issueMonth),
      certUrl: fullVerifyUrl,
      certId: certificate.certCode,
    });
    return `https://www.linkedin.com/profile/add?${params.toString()}`;
  }, [certificate.issuedAt, certificate.certCode, courseTitleText, fullVerifyUrl, isGold]);

  const obv3Href = `/api/certificates/verify/${encodeURIComponent(certificate.certCode)}?format=obv3`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullVerifyUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-4">
      {/* Print-only stylesheet ensuring crisp A4 landscape output */}
      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 8mm;
          }
          body * {
            visibility: hidden !important;
          }
          .learncs-cert-printable,
          .learncs-cert-printable * {
            visibility: visible !important;
          }
          .learncs-cert-printable {
            position: fixed !important;
            inset: 0 !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            box-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .learncs-cert-no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Printable Editorial Certificate Frame */}
      <div
        className={`learncs-cert-printable relative overflow-hidden rounded-2xl border-2 p-5 sm:p-8 lg:p-10 shadow-lg ${
          isGold
            ? "border-amber-500/80 bg-[#fffdf7] text-[#1c1917]"
            : "border-[#005230]/60 bg-[#f9fcf7] text-[#181d19]"
        }`}
      >
        {/* Decorative Double Inner Frame */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-xl border ${
            isGold ? "border-amber-400/60" : "border-[#005230]/25"
          }`}
        />

        {/* Subtle Corner Watermark / Radial Aura */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl ${
            isGold ? "bg-amber-400/20" : "bg-emerald-500/12"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl ${
            isGold ? "bg-yellow-500/15" : "bg-teal-500/10"
          }`}
        />

        {/* Revoked Stamp Overlay */}
        {isRevoked && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-rose-950/10">
            <div className="-rotate-12 rounded-xl border-4 border-rose-600/80 bg-white/90 px-8 py-3 text-center shadow-lg">
              <div className="font-mono-code text-2xl sm:text-4xl font-black tracking-widest text-rose-600">
                REVOKED
              </div>
              {certificate.revokeReason && (
                <div className="mt-1 text-xs font-semibold text-rose-800">
                  {certificate.revokeReason}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:gap-8">
          {/* Header Row: Brand + Tier Seal */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono-code text-sm font-bold text-white ${
                    isGold ? "bg-amber-700" : "bg-[#005230]"
                  }`}
                >
                  CS
                </span>
                <div>
                  <div className="text-base font-bold tracking-tight text-[#121814]">
                    LearnCS Academy
                  </div>
                  <div className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#4b554e]">
                    {lang === "bn"
                      ? "ইঞ্জিনিয়ারিং এক্সেলেন্স সার্টিফিকেশন"
                      : "ENGINEERING EXCELLENCE CREDENTIAL"}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isGold ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/60 bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 px-3.5 py-1.5 text-xs font-bold text-amber-900 shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  <span>
                    {lang === "bn"
                      ? "গোল্ড সিল · লাইভ জুম টেকনিক্যাল ইন্টারভিউ ভেরিফায়েড"
                      : "Gold Seal · Live Zoom Technical Interview Verified"}
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#005230]/35 bg-[#e5ece6] px-3.5 py-1.5 text-xs font-bold text-[#005230]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#146c43]" />
                  <span>
                    {lang === "bn"
                      ? "ভেরিফায়েড অনলাইন এক্সাম সার্টিফিকেট"
                      : "Verified Online Exam Certificate"}
                  </span>
                </span>
              )}
            </div>
          </div>

          {/* Center Body: Recipient & Course Title */}
          <div className="space-y-4 py-2 text-center sm:px-6">
            <div className="font-mono-code text-[11px] font-bold uppercase tracking-[0.22em] text-[#4b554e]">
              {lang === "bn"
                ? "এই মর্মে প্রত্যয়ন করা হচ্ছে যে"
                : "THIS IS TO CERTIFY THAT"}
            </div>

            <h2
              className={`font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
                isGold ? "text-[#78350f]" : "text-[#005230]"
              }`}
            >
              {certificate.recipientName}
            </h2>

            <p className="mx-auto max-w-2xl text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#3f4941]">
              {isGold
                ? lang === "bn"
                  ? "সাফল্যের সাথে কোর্স, প্রোক্টরড অনলাইন পরীক্ষা এবং লাইভ জুম টেকনিক্যাল ইন্টারভিউ সম্পন্ন করেছেন:"
                  : "has successfully completed the curriculum, passed the proctored assessment, and cleared the live Zoom technical interview for:"
                : lang === "bn"
                  ? "সাফল্যের সাথে কোর্স সিলেবাস ও সার্ভার-ভেরিফায়েড চূড়ান্ত অনলাইন পরীক্ষা সম্পন্ন করেছেন:"
                  : "has successfully completed the course curriculum and passed the server-verified final examination for:"}
            </p>

            <div className="inline-block rounded-xl border border-black/10 bg-white/80 px-5 py-3 shadow-xs">
              <div className="font-editorial text-xl sm:text-2xl font-bold text-[#121814]">
                {courseTitleText}
              </div>
              {typeof certificate.scorePercent === "number" && (
                <div className="mt-1 flex flex-wrap items-center justify-center gap-3 font-mono-code text-xs font-semibold text-[#3f4941]">
                  <span>
                    {lang === "bn" ? "এক্সাম স্কোর:" : "Exam Score:"}{" "}
                    <strong className={isGold ? "text-amber-700" : "text-[#005230]"}>
                      {Math.round(certificate.scorePercent)}%
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isGold
                      ? lang === "bn"
                        ? "টিয়ার ২ (গোল্ড প্রো)"
                        : "Tier 2 (Gold Pro)"
                      : lang === "bn"
                        ? "টিয়ার ১ (ফ্রি ভেরিফায়েড)"
                        : "Tier 1 (Free Verified)"}
                  </span>
                </div>
              )}
            </div>

            {/* Live Zoom Interview Notes (Gold Tier) */}
            {isGold && (certificate.interviewerName || certificate.interviewNotes) && (
              <div className="mx-auto max-w-2xl rounded-xl border border-amber-400/50 bg-amber-50/70 px-4 py-3 text-left text-xs sm:text-[13px] text-amber-950">
                <div className="flex flex-wrap items-center justify-between gap-2 font-semibold text-amber-900">
                  <span className="inline-flex items-center gap-1.5">
                    <Video className="h-3.5 w-3.5 text-amber-700" />
                    {lang === "bn" ? "লাইভ ইন্টারভিউ ভেরিফিকেশন" : "Live Interview Verification"}
                  </span>
                  {certificate.interviewerName && (
                    <span className="font-mono-code text-[11.5px]">
                      {lang === "bn" ? "ইন্টারভিউয়ার:" : "Interviewer:"}{" "}
                      {certificate.interviewerName}
                    </span>
                  )}
                </div>
                {certificate.interviewNotes && (
                  <p className="mt-1.5 leading-relaxed text-amber-900/90">
                    “{certificate.interviewNotes}”
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Footer Row: Seal, Issue Date, Credential ID & QR Code */}
          <div className="grid grid-cols-1 items-end gap-5 border-t border-black/10 pt-5 sm:grid-cols-3">
            {/* Issuer Signature / Seal */}
            <div className="flex items-center gap-3">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 shadow-xs ${
                  isGold
                    ? "border-amber-500 bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-500 text-amber-950"
                    : "border-[#005230] bg-gradient-to-br from-emerald-100 to-emerald-200 text-[#005230]"
                }`}
              >
                <Award className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="font-editorial text-sm font-bold text-[#121814]">
                  LearnCS Verification Board
                </div>
                <div className="text-xs text-[#4b554e]">
                  {lang === "bn" ? "ইস্যুর তারিখ:" : "Issued:"}{" "}
                  {formatDisplayDate(certificate.issuedAt, lang)}
                </div>
                <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold">
                  {isRevoked ? (
                    <span className="inline-flex items-center gap-1 text-rose-700">
                      <XCircle className="h-3 w-3" />
                      {lang === "bn" ? "বাতিলকৃত" : "Revoked"}
                    </span>
                  ) : (
                    <span className={isGold ? "text-amber-700" : "text-[#005230]"}>
                      <CheckCircle2 className="mr-0.5 inline h-3 w-3" />
                      {lang === "bn" ? "সক্রিয় ও ভেরিফায়েড" : "Active & Verified"}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Credential Code */}
            <div className="text-left sm:text-center space-y-1">
              <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#4b554e]">
                {lang === "bn" ? "ক্রেডেনশিয়াল আইডি" : "CREDENTIAL ID"}
              </div>
              <div className="font-mono-code text-sm font-bold tracking-wider text-[#121814]">
                {certificate.certCode}
              </div>
              <div className="truncate font-mono-code text-[10.5px] text-[#4b554e]">
                {verifyPath}
              </div>
            </div>

            {/* Deterministic QR Matrix */}
            <div className="flex items-center justify-start gap-3 sm:justify-end">
              <div className="text-left sm:text-right text-[11px] leading-snug text-[#4b554e]">
                <div className="font-semibold text-[#121814]">
                  {lang === "bn" ? "পাবলিক ভেরিফিকেশন" : "Public Verification"}
                </div>
                <div>
                  {lang === "bn" ? "Open Badges 3.0 সামঞ্জস্যপূর্ণ" : "Open Badges 3.0 Ready"}
                </div>
              </div>
              <Link
                href={verifyPath}
                title={fullVerifyUrl}
                className="shrink-0 transition hover:scale-[1.03]"
              >
                <VerificationQrSvg value={fullVerifyUrl} isGold={isGold} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons Bar (hidden during print) */}
      {showActions && (
        <div className="learncs-cert-no-print flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2 text-[13.5px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>{lang === "bn" ? "প্রিন্ট / PDF সেভ করো" : "Print / Save PDF"}</span>
          </button>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#0a66c2]/40 bg-[#0a66c2]/10 px-4 py-2 text-[13.5px] font-semibold text-[#0a66c2] dark:text-[#60a5fa] transition hover:bg-[#0a66c2]/20"
          >
            <ExternalLink className="h-4 w-4" />
            <span>{lang === "bn" ? "LinkedIn-এ যুক্ত করো" : "Add to LinkedIn"}</span>
          </a>

          <a
            href={obv3Href}
            target="_blank"
            rel="noopener noreferrer"
            download={`${certificate.certCode}-openbadge-v3.json`}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
          >
            <FileJson className="h-4 w-4" />
            <span>
              {lang === "bn" ? "Open Badges 3.0 JSON" : "Download Open Badges 3.0 JSON"}
            </span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-muted)] transition hover:border-[var(--brand)] hover:text-[var(--text)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                <span>{lang === "bn" ? "লিংক কপি হয়েছে ✓" : "Link Copied ✓"}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>{lang === "bn" ? "ভেরিফাই লিংক কপি" : "Copy Verify URL"}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
