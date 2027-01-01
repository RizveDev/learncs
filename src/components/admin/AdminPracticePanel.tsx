"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Edit3,
  Eye,
  EyeOff,
  FlaskConical,
  FolderGit2,
  Hammer,
  Loader2,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { SkillTier } from "@/types/content";
import type { CmsProjectRecord, CmsProjectStatus } from "@/types/cms";
import type { AdminPanelProps } from "./AdminCoursesPanel";

interface ProjectFormState {
  isEdit: boolean;
  slug: string;
  titleBn: string;
  titleEn: string;
  taglineBn: string;
  taglineEn: string;
  tier: SkillTier;
  estimatedHours: string;
  skillsCsv: string;
  status: CmsProjectStatus;
}

const EMPTY_PROJECT: ProjectFormState = {
  isEdit: false,
  slug: "",
  titleBn: "",
  titleEn: "",
  taglineBn: "",
  taglineEn: "",
  tier: "Practitioner",
  estimatedHours: "8–12 hrs",
  skillsCsv: "Systems, Networking, Testing",
  status: "published",
};

export function AdminPracticePanel({
  lang,
  adminFetch,
  notify,
  onMutated,
}: AdminPanelProps) {
  const [projects, setProjects] = useState<CmsProjectRecord[]>([]);
  const [stats, setStats] = useState({ exercises: 0, microBuilds: 0, projects: 0 });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      const res = await adminFetch(`/api/admin/projects?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setProjects(Array.isArray(data.projects) ? data.projects : []);
        if (data.practiceStats) {
          setStats({
            exercises: Number(data.practiceStats.exercises ?? 0),
            microBuilds: Number(data.practiceStats.microBuilds ?? 0),
            projects: Number(data.practiceStats.projects ?? 0),
          });
        }
      }
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  }, [adminFetch, search]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = form.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!cleanSlug) {
      notify("err", "Valid project slug is required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        slug: cleanSlug,
        title: {
          bn: form.titleBn.trim() || form.titleEn.trim(),
          en: form.titleEn.trim() || form.titleBn.trim(),
        },
        tagline: {
          bn: form.taglineBn.trim() || form.taglineEn.trim(),
          en: form.taglineEn.trim() || form.taglineBn.trim(),
        },
        tier: form.tier,
        estimatedHours: form.estimatedHours.trim() || "8–12 hrs",
        skills: form.skillsCsv
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        status: form.status,
      };

      const res = await adminFetch("/api/admin/projects", {
        method: form.isEdit ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save project");

      notify(
        "ok",
        form.isEdit ? `Project "${cleanSlug}" updated.` : `Project "${cleanSlug}" created.`
      );
      setShowForm(false);
      setForm(EMPTY_PROJECT);
      await loadProjects();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save project.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (p: CmsProjectRecord) => {
    const nextStatus: CmsProjectStatus = p.status === "published" ? "hidden" : "published";
    try {
      const res = await adminFetch("/api/admin/projects", {
        method: "PATCH",
        body: JSON.stringify({ slug: p.slug, status: nextStatus }),
      });
      if (!res.ok) throw new Error("Toggle failed");
      notify("ok", `${p.slug} → ${nextStatus}`);
      await loadProjects();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update project.");
    }
  };

  const handleDelete = async (p: CmsProjectRecord) => {
    try {
      const res = await adminFetch(
        `/api/admin/projects?slug=${encodeURIComponent(p.slug)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed");
      notify("ok", `Removed CMS project "${p.slug}".`);
      await loadProjects();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not delete project.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>{lang === "bn" ? "গাইডেড প্রজেক্ট" : "Guided Projects"}</span>
            <FolderGit2 className="h-4 w-4 text-[var(--brand)]" />
          </div>
          <p className="mt-2 font-mono-code text-2xl font-bold text-[var(--text)]">
            {stats.projects || projects.length}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>{lang === "bn" ? "প্র্যাকটিস প্রবলেম" : "Practice Exercises"}</span>
            <FlaskConical className="h-4 w-4 text-[var(--brand)]" />
          </div>
          <p className="mt-2 font-mono-code text-2xl font-bold text-[var(--text)]">
            {stats.exercises}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>{lang === "bn" ? "১৫–৪৫মি মাইক্রো-বিল্ড" : "15–45m Micro-Builds"}</span>
            <Hammer className="h-4 w-4 text-[var(--accent-amber)]" />
          </div>
          <p className="mt-2 font-mono-code text-2xl font-bold text-[var(--text)]">
            {stats.microBuilds}
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "bn" ? "প্রজেক্ট খুঁজুন..." : "Search guided projects..."}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-xs text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_PROJECT);
            setShowForm((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{lang === "bn" ? "নতুন প্রজেক্ট যোগ করুন" : "New Project"}</span>
        </button>
      </div>

      {/* Create / Edit Project Form */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-[var(--brand)]/50 bg-[var(--surface)] p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--text)]">
              {form.isEdit ? `Edit Project: ${form.slug}` : "Create Guided Project"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-[var(--text-muted)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <input
              type="text"
              required
              disabled={form.isEdit}
              placeholder="Slug (e.g. mini-redis)"
              value={form.slug}
              onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)] disabled:opacity-60"
            />
            <select
              value={form.tier}
              onChange={(e) => setForm((p) => ({ ...p, tier: e.target.value as SkillTier }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            >
              <option value="Apprentice">Apprentice</option>
              <option value="Practitioner">Practitioner</option>
              <option value="Expert">Expert</option>
            </select>
            <input
              type="text"
              placeholder="Estimated Hours (e.g. 10–15 hrs)"
              value={form.estimatedHours}
              onChange={(e) => setForm((p) => ({ ...p, estimatedHours: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <select
              value={form.status}
              onChange={(e) =>
                setForm((p) => ({ ...p, status: e.target.value as CmsProjectStatus }))
              }
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold text-[var(--text)]"
            >
              <option value="published">Published</option>
              <option value="hidden">Hidden</option>
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Title (বাংলা)"
              value={form.titleBn}
              onChange={(e) => setForm((p) => ({ ...p, titleBn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
            />
            <input
              type="text"
              required
              placeholder="Title (English)"
              value={form.titleEn}
              onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Tagline (বাংলা)"
              value={form.taglineBn}
              onChange={(e) => setForm((p) => ({ ...p, taglineBn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Tagline (English)"
              value={form.taglineEn}
              onChange={(e) => setForm((p) => ({ ...p, taglineEn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              placeholder="Skills (comma separated)"
              value={form.skillsCsv}
              onChange={(e) => setForm((p) => ({ ...p, skillsCsv: e.target.value }))}
              className="flex-1 min-w-[220px] rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>{form.isEdit ? "Save Project" : "Create Project"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-10 text-sm text-[var(--text-muted)]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading projects...</span>
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] uppercase text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Tier / Hours</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {projects.map((p) => (
                <tr key={p.slug} className="hover:bg-[var(--surface-alt)]/40">
                  <td className="px-4 py-3">
                    <div className="font-bold text-[var(--text)]">{p.title[lang]}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{p.tagline[lang]}</div>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text)]">{p.tier}</span> ·{" "}
                    {p.estimatedHours}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold capitalize ${
                        p.status === "published"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-red-500/15 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(p)}
                        className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                        title={p.status === "published" ? "Hide" : "Publish"}
                      >
                        {p.status === "published" ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setForm({
                            isEdit: true,
                            slug: p.slug,
                            titleBn: p.title.bn,
                            titleEn: p.title.en,
                            taglineBn: p.tagline.bn,
                            taglineEn: p.tagline.en,
                            tier: p.tier,
                            estimatedHours: p.estimatedHours,
                            skillsCsv: p.skills.join(", "),
                            status: p.status,
                          });
                          setShowForm(true);
                        }}
                        className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                        title="Edit Project"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      {p.source !== "repo" && (
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-red-500 hover:text-red-500 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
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
