"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CreditCard,
  DollarSign,
  Globe,
  Loader2,
  RefreshCw,
  Save,
  Settings,
  ShieldAlert,
} from "lucide-react";
import type { MentorshipPlan } from "@/types/certification";
import type { AuditLogEntry, SiteSettings } from "@/types/cms";
import type { AdminPanelProps } from "./AdminCoursesPanel";

export function AdminSettingsPanel({
  lang,
  adminFetch,
  notify,
  onMutated,
}: AdminPanelProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [revalidating, setRevalidating] = useState(false);

  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [plans, setPlans] = useState<MentorshipPlan[]>([]);
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [sRes, pRes, lRes] = await Promise.all([
        adminFetch("/api/admin/settings"),
        adminFetch("/api/admin/mentorship-plans"),
        adminFetch("/api/admin/audit-logs?limit=50"),
      ]);
      if (sRes.ok) {
        const sData = await sRes.json();
        if (sData.settings) setSettings(sData.settings);
      }
      if (pRes.ok) {
        const pData = await pRes.json();
        setPlans(Array.isArray(pData.plans) ? pData.plans : []);
      }
      if (lRes.ok) {
        const lData = await lRes.json();
        setLogs(Array.isArray(lData.logs) ? lData.logs : []);
      }
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  }, [adminFetch]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleSaveSettings = async (patch: Partial<SiteSettings>, label: string) => {
    setSaving(true);
    try {
      const res = await adminFetch("/api/admin/settings", {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save settings");
      if (data.settings) setSettings(data.settings);
      notify("ok", `${label} updated.`);
      await loadAll();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleSavePlan = async (plan: MentorshipPlan) => {
    setSaving(true);
    try {
      const res = await adminFetch("/api/admin/mentorship-plans", {
        method: "PATCH",
        body: JSON.stringify(plan),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Plan update failed");
      notify("ok", `Updated pricing for "${plan.slug}".`);
      await loadAll();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update plan.");
    } finally {
      setSaving(false);
    }
  };

  const handleRevalidateAll = async () => {
    setRevalidating(true);
    try {
      const res = await adminFetch("/api/admin/settings", {
        method: "POST",
        body: JSON.stringify({ action: "revalidate_all" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Revalidation failed");
      notify(
        "ok",
        `Revalidated ${Array.isArray(data.paths) ? data.paths.length : "all"} live routes!`
      );
      await loadAll();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not revalidate cache.");
    } finally {
      setRevalidating(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-12 text-sm text-[var(--text-muted)]">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading site settings & audit logs...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. 1-Click Cache Revalidate & Maintenance Mode */}
      <div className="flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
            <Settings className="h-4 w-4 text-[var(--brand)]" />
            <span>
              {lang === "bn"
                ? "গ্লোবাল সাইট সেটিংস, পেমেন্ট ও অডিট লগ"
                : "Global Site Settings, Payments & Audit Logs"}
            </span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "যেকোনো পরিবর্তন সেভ করলে Next.js On-Demand ISR-এ ১ সেকেন্ডে লাইভ হয়।"
              : "Changes persist to CMS settings and trigger Next.js On-Demand ISR revalidation."}
          </p>
        </div>

        <button
          type="button"
          disabled={revalidating}
          onClick={handleRevalidateAll}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${revalidating ? "animate-spin" : ""}`} />
          <span>{lang === "bn" ? "১-ক্লিক Revalidate Live Site" : "1-Click Revalidate Live Site"}</span>
        </button>
      </div>

      {/* 2. General Identity + Feature Flags */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
              <Globe className="h-4 w-4 text-[var(--brand)]" />
              <span>General Site Identity</span>
            </h3>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSaveSettings({ general: settings.general }, "General Identity")}
              className="inline-flex items-center gap-1 rounded bg-[var(--brand)] px-3 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
            >
              <Save className="h-3 w-3" />
              <span>Save</span>
            </button>
          </div>

          <div className="space-y-2.5">
            <input
              type="text"
              placeholder="Site Name"
              value={settings.general.siteName}
              onChange={(e) =>
                setSettings((p) =>
                  p ? { ...p, general: { ...p.general, siteName: e.target.value } } : p
                )
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Tagline (বাংলা)"
              value={settings.general.taglineBn}
              onChange={(e) =>
                setSettings((p) =>
                  p ? { ...p, general: { ...p.general, taglineBn: e.target.value } } : p
                )
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Tagline (English)"
              value={settings.general.taglineEn}
              onChange={(e) =>
                setSettings((p) =>
                  p ? { ...p, general: { ...p.general, taglineEn: e.target.value } } : p
                )
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="email"
                placeholder="Support Email"
                value={settings.general.supportEmail}
                onChange={(e) =>
                  setSettings((p) =>
                    p ? { ...p, general: { ...p.general, supportEmail: e.target.value } } : p
                  )
                }
                className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
              />
              <input
                type="text"
                placeholder="Support WhatsApp"
                value={settings.general.supportWhatsapp}
                onChange={(e) =>
                  setSettings((p) =>
                    p ? { ...p, general: { ...p.general, supportWhatsapp: e.target.value } } : p
                  )
                }
                className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
              />
            </div>
          </div>
        </section>

        {/* Feature Flags & Maintenance Mode */}
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
              <ShieldAlert className="h-4 w-4 text-[var(--accent-amber)]" />
              <span>Feature Flags & Maintenance Mode</span>
            </h3>
            <button
              type="button"
              disabled={saving}
              onClick={() =>
                handleSaveSettings({ featureFlags: settings.featureFlags }, "Feature Flags")
              }
              className="inline-flex items-center gap-1 rounded bg-[var(--brand)] px-3 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
            >
              <Save className="h-3 w-3" />
              <span>Save Flags</span>
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            <label className="flex items-center justify-between rounded-lg border border-red-500/40 bg-red-500/10 p-3 cursor-pointer">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <div>
                  <div className="font-bold text-red-700 dark:text-red-300">
                    Maintenance Mode
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Shows maintenance screen to public visitors (/admin stays accessible)
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.featureFlags.maintenanceMode}
                onChange={(e) =>
                  setSettings((p) =>
                    p
                      ? {
                          ...p,
                          featureFlags: {
                            ...p.featureFlags,
                            maintenanceMode: e.target.checked,
                          },
                        }
                      : p
                  )
                }
                className="h-4 w-4 accent-red-600"
              />
            </label>

            {(
              [
                { key: "examsEnabled", label: "Online Certification Exams Enabled" },
                { key: "mentorshipEnabled", label: "1-on-1 Mentorship Funnel Enabled" },
                { key: "guestModeEnabled", label: "Guest LocalStorage Learning Mode" },
                { key: "registrationEnabled", label: "New Account Registration Open" },
              ] as const
            ).map((flag) => (
              <label
                key={flag.key}
                className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/50 px-3 py-2 cursor-pointer"
              >
                <span className="font-semibold text-[var(--text)]">{flag.label}</span>
                <input
                  type="checkbox"
                  checked={settings.featureFlags[flag.key]}
                  onChange={(e) =>
                    setSettings((p) =>
                      p
                        ? {
                            ...p,
                            featureFlags: {
                              ...p.featureFlags,
                              [flag.key]: e.target.checked,
                            },
                          }
                        : p
                    )
                  }
                  className="h-4 w-4 accent-[var(--brand)]"
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* 3. Payment Numbers & Cal.com URL */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
            <CreditCard className="h-4 w-4 text-[var(--brand)]" />
            <span>bKash / Nagad / Bank Payment Instructions & Cal.com URL</span>
          </h3>
          <button
            type="button"
            disabled={saving}
            onClick={() =>
              handleSaveSettings({ paymentMethods: settings.paymentMethods }, "Payment Methods")
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Payment Config</span>
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
              bKash Number
            </label>
            <input
              type="text"
              value={settings.paymentMethods.bkashNumber}
              onChange={(e) =>
                setSettings((p) =>
                  p
                    ? {
                        ...p,
                        paymentMethods: { ...p.paymentMethods, bkashNumber: e.target.value },
                      }
                    : p
                )
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
              Nagad Number
            </label>
            <input
              type="text"
              value={settings.paymentMethods.nagadNumber}
              onChange={(e) =>
                setSettings((p) =>
                  p
                    ? {
                        ...p,
                        paymentMethods: { ...p.paymentMethods, nagadNumber: e.target.value },
                      }
                    : p
                )
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
              Bank Account
            </label>
            <input
              type="text"
              value={settings.paymentMethods.bankAccount}
              onChange={(e) =>
                setSettings((p) =>
                  p
                    ? {
                        ...p,
                        paymentMethods: { ...p.paymentMethods, bankAccount: e.target.value },
                      }
                    : p
                )
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
              Default Cal.com URL
            </label>
            <input
              type="url"
              value={settings.paymentMethods.calBookingUrl}
              onChange={(e) =>
                setSettings((p) =>
                  p
                    ? {
                        ...p,
                        paymentMethods: { ...p.paymentMethods, calBookingUrl: e.target.value },
                      }
                    : p
                )
              }
              placeholder="https://cal.com/..."
              className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)]"
            />
          </div>
        </div>
      </section>

      {/* 4. Mentorship Plan & Pricing Editor */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
          <DollarSign className="h-4 w-4 text-[var(--brand)]" />
          <span>Mentorship Plans & Live Pricing Editor</span>
        </h3>

        <div className="space-y-3">
          {plans.map((plan, idx) => (
            <div
              key={plan.id}
              className="grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/40 p-3.5 lg:grid-cols-[1.4fr_100px_90px_1fr_auto] lg:items-center"
            >
              <div>
                <div className="font-bold text-xs text-[var(--text)]">{plan.title[lang]}</div>
                <div className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  {plan.slug}
                </div>
              </div>
              <div>
                <label className="mb-0.5 block text-[10px] text-[var(--text-muted)]">BDT</label>
                <input
                  type="number"
                  value={plan.priceBdt}
                  onChange={(e) => {
                    const next = [...plans];
                    next[idx] = { ...next[idx], priceBdt: Number(e.target.value) };
                    setPlans(next);
                  }}
                  className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-code text-xs text-[var(--text)]"
                />
              </div>
              <div>
                <label className="mb-0.5 block text-[10px] text-[var(--text-muted)]">USD</label>
                <input
                  type="number"
                  value={plan.priceUsd}
                  onChange={(e) => {
                    const next = [...plans];
                    next[idx] = { ...next[idx], priceUsd: Number(e.target.value) };
                    setPlans(next);
                  }}
                  className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-code text-xs text-[var(--text)]"
                />
              </div>
              <div>
                <label className="mb-0.5 block text-[10px] text-[var(--text-muted)]">
                  Cal.com Link
                </label>
                <input
                  type="text"
                  value={plan.calLink ?? ""}
                  onChange={(e) => {
                    const next = [...plans];
                    next[idx] = { ...next[idx], calLink: e.target.value || null };
                    setPlans(next);
                  }}
                  placeholder="https://cal.com/..."
                  className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-code text-xs text-[var(--text)]"
                />
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSavePlan(plan)}
                className="inline-flex items-center gap-1 rounded bg-[var(--brand)] px-3 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
              >
                <Save className="h-3 w-3" />
                <span>Save</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Security Audit Logs */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
            <Activity className="h-4 w-4 text-[var(--brand)]" />
            <span>Security Audit Logs ({logs.length})</span>
          </h3>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
          {logs.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--text-muted)]">
              No audit log entries recorded yet.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] uppercase text-[var(--text-muted)]">
                <tr>
                  <th className="px-3 py-2.5">Time</th>
                  <th className="px-3 py-2.5">Actor</th>
                  <th className="px-3 py-2.5">Action</th>
                  <th className="px-3 py-2.5">Entity</th>
                  <th className="px-3 py-2.5">Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-[var(--surface-alt)]/40">
                    <td className="px-3 py-2 font-mono-code text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="px-3 py-2 font-medium text-[var(--text)]">
                      {log.actorEmail}
                    </td>
                    <td className="px-3 py-2">
                      <span className="rounded bg-[var(--brand-soft)] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[var(--brand)]">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-3 py-2 font-mono-code text-[11px] text-[var(--text-muted)]">
                      {log.entityType}/{log.entityId}
                    </td>
                    <td className="px-3 py-2 text-[var(--text-muted)]">{log.diffSummary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
