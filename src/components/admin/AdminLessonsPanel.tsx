"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Edit3,
  ExternalLink,
  FileText,
  Loader2,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { COURSES } from "@/data/courses";
import type { SkillTier, VisualizerId } from "@/types/content";
import type { CmsLessonRecord, CmsLessonStatus } from "@/types/cms";
import type { AdminPanelProps } from "./AdminCoursesPanel";

interface LessonFormState {
  isEdit: boolean;
  slug: string;
  courseSlug: string;
  status: CmsLessonStatus;
  titleBn: string;
  titleEn: string;
  shortTitleBn: string;
  shortTitleEn: string;
  summaryBn: string;
  summaryEn: string;
  whyItMattersBn: string;
  whyItMattersEn: string;
  difficulty: CmsLessonRecord["difficulty"];
  readMinutes: number;
  visualizerId: VisualizerId;
}

const EMPTY_LESSON_FORM = (courseSlug: string): LessonFormState => ({
  isEdit: false,
  slug: "",
  courseSlug,
  status: "published",
  titleBn: "",
  titleEn: "",
  shortTitleBn: "",
  shortTitleEn: "",
  summaryBn: "",
  summaryEn: "",
  whyItMattersBn: "",
  whyItMattersEn: "",
  difficulty: "Practitioner",
  readMinutes: 15,
  visualizerId: "byte-memory",
});

export function AdminLessonsPanel({
  lang,
  adminFetch,
  notify,
  onMutated,
}: AdminPanelProps) {
  const [courseFilter, setCourseFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"all" | CmsLessonStatus>("all");
  const [search, setSearch] = useState("");
  const [lessons, setLessons] = useState<CmsLessonRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<LessonFormState>(
    EMPTY_LESSON_FORM(COURSES[0]?.slug ?? "c")
  );
  const [saving, setSaving] = useState(false);

  const loadLessons = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (courseFilter) params.set("courseSlug", courseFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search.trim()) params.set("search", search.trim());
      const res = await adminFetch(`/api/admin/lessons?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setLessons(Array.isArray(data.lessons) ? data.lessons : []);
      }
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  }, [adminFetch, courseFilter, statusFilter, search]);

  useEffect(() => {
    void loadLessons();
  }, [loadLessons]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = form.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!cleanSlug) {
      notify("err", "Valid lesson slug is required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        slug: cleanSlug,
        courseSlug: form.courseSlug || COURSES[0]?.slug || "c",
        status: form.status,
        title: {
          bn: form.titleBn.trim() || form.titleEn.trim(),
          en: form.titleEn.trim() || form.titleBn.trim(),
        },
        shortTitle: {
          bn: form.shortTitleBn.trim() || form.titleBn.trim() || form.titleEn.trim(),
          en: form.shortTitleEn.trim() || form.titleEn.trim() || form.titleBn.trim(),
        },
        summary: {
          bn: form.summaryBn.trim() || form.summaryEn.trim(),
          en: form.summaryEn.trim() || form.summaryBn.trim(),
        },
        whyItMatters: {
          bn: form.whyItMattersBn.trim() || form.whyItMattersEn.trim(),
          en: form.whyItMattersEn.trim() || form.whyItMattersBn.trim(),
        },
        difficulty: form.difficulty,
        readMinutes: Number(form.readMinutes) || 15,
        visualizerId: form.visualizerId,
      };

      const res = await adminFetch("/api/admin/lessons", {
        method: form.isEdit ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save lesson");

      notify(
        "ok",
        form.isEdit
          ? `Lesson "${cleanSlug}" updated & revalidated.`
          : `Lesson "${cleanSlug}" created & live at /lessons/${cleanSlug}.`
      );
      setShowForm(false);
      await loadLessons();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save lesson.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (lesson: CmsLessonRecord) => {
    try {
      const res = await adminFetch(
        `/api/admin/lessons?slug=${encodeURIComponent(lesson.slug)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed");
      notify("ok", `Removed CMS record for "${lesson.slug}".`);
      await loadLessons();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not delete lesson.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
            <FileText className="h-4 w-4 text-[var(--brand)]" />
            <span>
              {lang === "bn"
                ? `লেসন স্টুডিও (${lessons.length}টি লেসন)`
                : `Lessons Studio (${lessons.length} Lessons)`}
            </span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "বিদ্যমান ২৯৩+ লেসন এডিট বা নতুন বাংলা/ইংরেজি লেসন তৈরি করে লাইভ প্রিভিউ দেখুন।"
              : "Filter across 293+ lessons, edit bilingual content, or author new lessons with instant live preview."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_LESSON_FORM(courseFilter || COURSES[0]?.slug || "c"));
            setShowForm((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{lang === "bn" ? "নতুন লেসন লিখুন" : "New Lesson"}</span>
        </button>
      </div>

      {/* Bilingual Lesson Editor */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-[var(--brand)]/50 bg-[var(--surface)] p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--text)]">
              {form.isEdit ? `Edit Lesson: ${form.slug}` : "Create New Bilingual Lesson"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-[var(--text-muted)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Slug *
              </label>
              <input
                type="text"
                required
                disabled={form.isEdit}
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                placeholder="e.g. ebpf-tracing-intro"
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)] disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Course *
              </label>
              <select
                value={form.courseSlug}
                onChange={(e) => setForm((p) => ({ ...p, courseSlug: e.target.value }))}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-2 text-xs text-[var(--text)]"
              >
                {COURSES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.shortTitle} ({c.slug})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Difficulty
              </label>
              <select
                value={form.difficulty}
                onChange={(e) =>
                  setForm((p) => ({ ...p, difficulty: e.target.value as SkillTier }))
                }
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-2 text-xs text-[var(--text)]"
              >
                <option value="Apprentice">Apprentice</option>
                <option value="Practitioner">Practitioner</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Read Minutes
              </label>
              <input
                type="number"
                min={3}
                max={120}
                value={form.readMinutes}
                onChange={(e) =>
                  setForm((p) => ({ ...p, readMinutes: Number(e.target.value) }))
                }
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((p) => ({ ...p, status: e.target.value as CmsLessonStatus }))
                }
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-2 text-xs font-semibold text-[var(--text)]"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="hidden">Hidden</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Title (বাংলা) *"
              value={form.titleBn}
              onChange={(e) => setForm((p) => ({ ...p, titleBn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
            />
            <input
              type="text"
              required
              placeholder="Title (English) *"
              value={form.titleEn}
              onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Short Title (বাংলা)"
              value={form.shortTitleBn}
              onChange={(e) => setForm((p) => ({ ...p, shortTitleBn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Short Title (English)"
              value={form.shortTitleEn}
              onChange={(e) => setForm((p) => ({ ...p, shortTitleEn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <textarea
              rows={3}
              placeholder="Summary (বাংলা)"
              value={form.summaryBn}
              onChange={(e) => setForm((p) => ({ ...p, summaryBn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
            />
            <textarea
              rows={3}
              placeholder="Summary (English)"
              value={form.summaryEn}
              onChange={(e) => setForm((p) => ({ ...p, summaryEn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
            />
            <textarea
              rows={2}
              placeholder="Why It Matters (বাংলা)"
              value={form.whyItMattersBn}
              onChange={(e) => setForm((p) => ({ ...p, whyItMattersBn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
            <textarea
              rows={2}
              placeholder="Why It Matters (English)"
              value={form.whyItMattersEn}
              onChange={(e) => setForm((p) => ({ ...p, whyItMattersEn: e.target.value }))}
              className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-[var(--text-muted)]">
                Visualizer ID:
              </label>
              <input
                type="text"
                value={form.visualizerId}
                onChange={(e) =>
                  setForm((p) => ({ ...p, visualizerId: e.target.value as VisualizerId }))
                }
                className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--text)]"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-[var(--border)] px-3.5 py-2 text-xs font-semibold text-[var(--text-muted)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                <span>{form.isEdit ? "Update Lesson" : "Publish Lesson"}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text)]"
          >
            <option value="">All Courses</option>
            {COURSES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.shortTitle} ({c.slug})
              </option>
            ))}
          </select>

          <div className="relative min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === "bn" ? "লেসন খুঁজুন..." : "Search lessons..."}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-xs text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "published", "draft", "hidden"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                statusFilter === st
                  ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons Table */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-10 text-sm text-[var(--text-muted)]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading lessons...</span>
          </div>
        ) : lessons.length === 0 ? (
          <div className="p-10 text-center text-sm text-[var(--text-muted)]">
            No lessons match this filter.
          </div>
        ) : (
          <>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] uppercase text-[var(--text-muted)]">
                <tr>
                  <th className="px-4 py-3">Lesson</th>
                  <th className="px-4 py-3">Course</th>
                  <th className="px-4 py-3">Meta</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {lessons.slice(0, 60).map((l) => (
                  <tr key={l.slug} className="hover:bg-[var(--surface-alt)]/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[var(--text)]">{l.title[lang]}</span>
                        {l.source !== "repo" && (
                          <span className="rounded bg-[var(--brand-soft)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--brand)]">
                            {l.source}
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 font-mono-code text-[11px] text-[var(--text-muted)]">
                        /lessons/{l.slug}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono-code text-[11px] text-[var(--text-muted)]">
                      {l.courseSlug}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-[var(--text-muted)]">
                      {l.difficulty} · {l.readMinutes}m · {l.quizCount} Qs
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold capitalize ${
                          l.status === "published"
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : l.status === "draft"
                              ? "bg-amber-500/15 text-[var(--accent-amber)]"
                              : "bg-red-500/15 text-red-700 dark:text-red-300"
                        }`}
                      >
                        {l.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/lessons/${l.slug}`}
                          target="_blank"
                          className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                          title="Live Preview"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setForm({
                              isEdit: true,
                              slug: l.slug,
                              courseSlug: l.courseSlug,
                              status: l.status,
                              titleBn: l.title.bn,
                              titleEn: l.title.en,
                              shortTitleBn: l.shortTitle.bn,
                              shortTitleEn: l.shortTitle.en,
                              summaryBn: l.summary.bn,
                              summaryEn: l.summary.en,
                              whyItMattersBn: l.whyItMatters.bn,
                              whyItMattersEn: l.whyItMatters.en,
                              difficulty: l.difficulty,
                              readMinutes: l.readMinutes,
                              visualizerId: l.visualizerId,
                            });
                            setShowForm(true);
                          }}
                          className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                          title="Edit Lesson"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        {l.source !== "repo" && (
                          <button
                            type="button"
                            onClick={() => handleDelete(l)}
                            className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-red-500 hover:text-red-500 cursor-pointer"
                            title="Remove CMS Override"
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
            {lessons.length > 60 && (
              <div className="border-t border-[var(--border-subtle)] bg-[var(--surface-alt)] px-4 py-2.5 text-center text-xs text-[var(--text-muted)]">
                Showing first 60 of {lessons.length} lessons. Filter by course or search to narrow down.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
