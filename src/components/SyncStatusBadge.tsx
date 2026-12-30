"use client";

import React, { useState } from "react";
import { CheckCircle2, CloudOff, Loader2, RefreshCw, TriangleAlert } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useToast } from "./ToastProvider";
import type { SyncStatus } from "@/lib/sync";

function statusLabel(status: SyncStatus, pending: number, lang: "bn" | "en"): string {
  switch (status) {
    case "syncing":
      return lang === "bn" ? "সিঙ্ক হচ্ছে..." : "Syncing...";
    case "synced":
      return lang === "bn" ? "সিঙ্কড" : "Synced";
    case "queued":
      return lang === "bn"
        ? `${pending}টি পরিবর্তন সিঙ্ক বাকি`
        : `${pending} change${pending === 1 ? "" : "s"} pending`;
    case "offline":
      return lang === "bn" ? "অফলাইন — পরে সিঙ্ক হবে" : "Offline — will sync";
    case "error":
      return lang === "bn" ? "সিঙ্ক ব্যর্থ" : "Sync failed";
    case "local":
    default:
      return lang === "bn" ? "লোকাল সেভ" : "Local save";
  }
}

export function SyncStatusBadge({ compact = false }: { compact?: boolean }) {
  const { lang, authEnabled, user, syncStatus, pendingSyncCount, retrySync } = useApp();
  const { toast } = useToast();
  const [retrying, setRetrying] = useState(false);

  if (!authEnabled) return null;

  const label = statusLabel(syncStatus, pendingSyncCount, lang);
  const canRetry =
    Boolean(user) &&
    (syncStatus === "error" ||
      syncStatus === "queued" ||
      syncStatus === "offline" ||
      pendingSyncCount > 0);

  const icon =
    syncStatus === "syncing" || retrying ? (
      <Loader2 className="h-3.5 w-3.5 animate-spin" />
    ) : syncStatus === "synced" ? (
      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
    ) : syncStatus === "error" ? (
      <TriangleAlert className="h-3.5 w-3.5 text-rose-500" />
    ) : (
      <CloudOff className="h-3.5 w-3.5" />
    );

  const handleRetry = async () => {
    if (retrying) return;
    setRetrying(true);
    const ok = await retrySync();
    setRetrying(false);
    toast(
      ok
        ? lang === "bn"
          ? "সব পরিবর্তন ক্লাউডে সিঙ্ক হয়েছে।"
          : "All changes synced to the cloud."
        : lang === "bn"
          ? "সিঙ্ক এখনো ব্যর্থ। ইন্টারনেট সংযোগ পরীক্ষা করো।"
          : "Sync still failed. Check your connection and try again.",
      ok ? "success" : "error"
    );
  };

  if (compact) {
    return (
      <div
        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1.5 text-[11px] font-semibold text-[var(--text-muted)]"
        title={label}
        aria-label={label}
      >
        {icon}
        {pendingSyncCount > 0 && (
          <span className="font-mono-code text-[10px] font-bold text-amber-600 dark:text-amber-400">
            {pendingSyncCount}
          </span>
        )}
        {canRetry && (
          <button
            type="button"
            onClick={() => void handleRetry()}
            disabled={retrying}
            aria-label={lang === "bn" ? "আবার সিঙ্ক করো" : "Retry sync"}
            className="rounded p-0.5 text-[var(--text-muted)] transition hover:text-[var(--text)] cursor-pointer"
          >
            <RefreshCw className={`h-3 w-3 ${retrying ? "animate-spin" : ""}`} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-muted)]"
    >
      {icon}
      <span className="hidden sm:inline">
        {user ? label : lang === "bn" ? "গেস্ট মোড — লোকাল সেভ" : "Guest mode — saved locally"}
      </span>
      <span className="sm:hidden">
        {user ? label : lang === "bn" ? "লোকাল" : "Local"}
      </span>
      {canRetry && (
        <button
          type="button"
          onClick={() => void handleRetry()}
          disabled={retrying}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text)] transition hover:border-emerald-500 disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`h-3 w-3 ${retrying ? "animate-spin" : ""}`} />
          {lang === "bn" ? "রিট্রাই" : "Retry"}
        </button>
      )}
    </div>
  );
}
