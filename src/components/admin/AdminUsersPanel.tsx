"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Ban,
  CheckCircle2,
  Loader2,
  Search,
  Shield,
  Users,
} from "lucide-react";
import type { AdminUserRecord, UserRole } from "@/types/cms";
import type { AdminPanelProps } from "./AdminCoursesPanel";

export function AdminUsersPanel({
  lang,
  adminFetch,
  notify,
  onMutated,
}: AdminPanelProps) {
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      const res = await adminFetch(`/api/admin/users?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setUsers(Array.isArray(data.users) ? data.users : []);
      }
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  }, [adminFetch, search]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const handleRoleChange = async (userId: string, role: UserRole) => {
    setBusyId(userId);
    try {
      const res = await adminFetch("/api/admin/users", {
        method: "PATCH",
        body: JSON.stringify({ id: userId, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Role update failed");
      notify("ok", `Updated role to ${role}.`);
      await loadUsers();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update role.");
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleSuspend = async (u: AdminUserRecord) => {
    setBusyId(u.id);
    try {
      const res = await adminFetch("/api/admin/users", {
        method: "PATCH",
        body: JSON.stringify({ id: u.id, isSuspended: !u.isSuspended }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Suspend update failed");
      notify("ok", u.isSuspended ? `Unsuspended ${u.displayName}.` : `Suspended ${u.displayName}.`);
      await loadUsers();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update account status.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
            <Users className="h-4 w-4 text-[var(--brand)]" />
            <span>
              {lang === "bn"
                ? `ইউজার ও RBAC ম্যানেজমেন্ট (${users.length})`
                : `Users & Role-Based Access Control (${users.length})`}
            </span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "লার্নারদের প্রগ্রেস দেখুন, super_admin / instructor / learner রোল দিন এবং অ্যাকাউন্ট সাসপেন্ড/আনসাসপেন্ড করুন।"
              : "Inspect learner progress, assign super_admin / instructor / learner roles, and suspend/unsuspend accounts."}
          </p>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "bn" ? "নাম, ইমেইল বা ইউজারনেম..." : "Search name, username, email..."}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] py-2 pl-9 pr-3 text-xs text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-10 text-sm text-[var(--text-muted)]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading users...</span>
          </div>
        ) : users.length === 0 ? (
          <div className="p-10 text-center text-sm text-[var(--text-muted)]">
            No matching users found.
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] uppercase text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3">Learner</th>
                <th className="px-4 py-3">Progress</th>
                <th className="px-4 py-3">RBAC Role</th>
                <th className="px-4 py-3">Account Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[var(--surface-alt)]/40">
                  <td className="px-4 py-3">
                    <div className="font-bold text-[var(--text)]">{u.displayName}</div>
                    <div className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      @{u.username} {u.email ? `· ${u.email}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono-code text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--text)] font-semibold">{u.lessonsCompleted}</span> lessons ·{" "}
                    <span className="text-[var(--brand)] font-semibold">{u.examsPassed}</span> exams ·{" "}
                    <span className="text-[var(--accent-amber)] font-semibold">{u.certificatesCount}</span> certs
                  </td>
                  <td className="px-4 py-3">
                    <div className="inline-flex items-center gap-1.5">
                      <Shield className="h-3.5 w-3.5 text-[var(--brand)]" />
                      <select
                        disabled={busyId === u.id}
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                        className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1 text-xs font-semibold text-[var(--text)]"
                      >
                        <option value="learner">learner</option>
                        <option value="instructor">instructor</option>
                        <option value="super_admin">super_admin</option>
                      </select>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        u.isSuspended
                          ? "bg-red-500/15 text-red-700 dark:text-red-300"
                          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {u.isSuspended ? "Suspended" : "Active"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      disabled={busyId === u.id}
                      onClick={() => handleToggleSuspend(u)}
                      className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                        u.isSuspended
                          ? "border-[var(--brand)] text-[var(--brand)] hover:bg-[var(--brand-soft)]"
                          : "border-red-500/40 text-red-600 hover:bg-red-500/10 dark:text-red-300"
                      }`}
                    >
                      {u.isSuspended ? (
                        <>
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Unsuspend</span>
                        </>
                      ) : (
                        <>
                          <Ban className="h-3 w-3" />
                          <span>Suspend</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
