"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Briefcase, Loader2, RefreshCw, Save } from "lucide-react";
import type {
  ServiceRequestRecord,
  ServiceRequestStatus,
} from "@/lib/service-requests-fallback";

const STATUS_OPTIONS: { value: ServiceRequestStatus; label: string; color: string }[] = [
  { value: "new", label: "New", color: "bg-sky-500/15 text-sky-700 dark:text-sky-300" },
  { value: "reviewing", label: "Reviewing", color: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  { value: "quoted", label: "Quoted", color: "bg-purple-500/15 text-purple-700 dark:text-purple-300" },
  { value: "in_progress", label: "In Progress", color: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
  { value: "completed", label: "Completed", color: "bg-teal-500/15 text-teal-700 dark:text-teal-300" },
  { value: "archived", label: "Archived", color: "bg-slate-500/15 text-slate-600 dark:text-slate-300" },
];

export function AdminServiceRequestsPanel({
  lang,
  adminFetch,
  notify,
}: {
  lang: "bn" | "en";
  adminFetch: (input: string, init?: RequestInit) => Promise<Response>;
  notify: (kind: "ok" | "err", text: string) => void;
}) {
  const [requests, setRequests] = useState<ServiceRequestRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<ServiceRequestStatus>("reviewing");
  const [draftNotes, setDraftNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminFetch(
        `/api/admin/service-requests?status=${encodeURIComponent(statusFilter)}`,
      );
      const data = await res.json();
      if (!res.ok) {
        notify("err", data?.error || "Failed to load service requests.");
      } else {
        setRequests(Array.isArray(data?.requests) ? data.requests : []);
      }
    } catch {
      notify("err", "Network error loading service requests.");
    } finally {
      setLoading(false);
    }
  }, [adminFetch, notify, statusFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSave = async (id: string) => {
    setSaving(true);
    try {
      const res = await adminFetch("/api/admin/service-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          status: draftStatus,
          adminNotes: draftNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data?.error || "Failed to update request.");
      } else {
        notify("ok", lang === "bn" ? "সার্ভিস রিকোয়েস্ট আপডেট হয়েছে।" : "Service request updated.");
        setEditingId(null);
        await load();
      }
    } catch {
      notify("err", "Network error updating request.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text)]">
            <Briefcase className="h-5 w-5 text-[var(--brand)]" />
            {lang === "bn"
              ? "স্টুডিও ও ক্লায়েন্ট সার্ভিস রিকোয়েস্ট"
              : "Studio & Client Service Requests"}
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "/services পেজ থেকে জমা দেওয়া সব ক্লায়েন্ট প্রজেক্ট রিকোয়েস্ট এখানে দেখা ও ম্যানেজ করা যাবে।"
              : "Review and manage client project inquiries submitted via /services."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]"
          >
            <option value="all">All statuses</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-xs text-[var(--text-muted)]">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading requests...
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center text-xs text-[var(--text-muted)]">
          {lang === "bn"
            ? "এই ফিল্টারে কোনো সার্ভিস রিকোয়েস্ট পাওয়া যায়নি।"
            : "No service requests found for this filter."}
        </div>
      ) : (
        <div className="space-y-3">
          {requests.map((r) => {
            const badge =
              STATUS_OPTIONS.find((s) => s.value === r.status) ?? STATUS_OPTIONS[0];
            const isEditing = editingId === r.id;
            return (
              <div
                key={r.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-[var(--text)]">{r.fullName}</p>
                      {r.company && (
                        <span className="rounded bg-[var(--surface-alt)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                          {r.company}
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${badge.color}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {r.email} · <span className="font-mono-code">{r.serviceType}</span>
                      {r.budget ? ` · ${r.budget}` : ""}
                      {r.timeline ? ` · ${r.timeline}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (isEditing) {
                        setEditingId(null);
                      } else {
                        setEditingId(r.id);
                        setDraftStatus(r.status);
                        setDraftNotes(r.adminNotes ?? "");
                      }
                    }}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
                  >
                    {isEditing ? "Close" : "Manage"}
                  </button>
                </div>

                <p className="rounded-xl bg-[var(--surface-alt)] p-3 text-xs leading-relaxed text-[var(--text)]">
                  {r.projectBrief}
                </p>

                {!isEditing && r.adminNotes && (
                  <p className="text-[11px] text-[var(--text-muted)]">
                    <strong>Note:</strong> {r.adminNotes}
                  </p>
                )}

                {isEditing && (
                  <div className="grid gap-3 border-t border-[var(--border)] pt-3 sm:grid-cols-3">
                    <div>
                      <label className="text-[11px] font-bold text-[var(--text-muted)]">
                        Status
                      </label>
                      <select
                        value={draftStatus}
                        onChange={(e) => setDraftStatus(e.target.value as ServiceRequestStatus)}
                        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-bold text-[var(--text-muted)]">
                        Internal Notes
                      </label>
                      <input
                        type="text"
                        value={draftNotes}
                        onChange={(e) => setDraftNotes(e.target.value)}
                        placeholder="Quoted amount, follow-up date, assigned dev..."
                        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div className="flex justify-end sm:col-span-3">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => void handleSave(r.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-1.5 text-xs font-bold text-[var(--on-brand)] disabled:opacity-60 cursor-pointer"
                      >
                        <Save className="h-3.5 w-3.5" />
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
