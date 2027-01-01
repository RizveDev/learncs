"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Save,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { COURSE_GROUPS } from "@/data/courses";
import type { CourseGroup } from "@/types/content";
import type { CmsCourseRecord, CmsCourseStatus } from "@/types/cms";

export interface AdminPanelProps {
  lang: "bn" | "en";
  adminFetch: (url: string, init?: RequestInit) => Promise<Response>;
  notify: (kind: "ok" | "err", text: string) => void;
  onMutated?: () => void;
}

interface CourseFormState {
  isEdit: boolean;
  slug: string;
  group: CourseGroup;
  status: CmsCourseStatus;
  isFeatured: boolean;
  sortOrder: number;
  titleBn: string;
  titleEn: string;
  shortTitle: string;
  level: string;
  taglineBn: string;
  taglineEn: string;
  descriptionBn: string;
  descriptionEn: string;
}

const EMPTY_COURSE_FORM: CourseFormState = {
  isEdit: false,
  slug: "",
  group: "languages",
  status: "published",
  isFeatured: false,
  sortOrder: 50,
  titleBn: "",
  titleEn: "",
  shortTitle: "",
  level: "Beginner → Principal",
  taglineBn: "",
  taglineEn: "",
  descriptionBn: "",
  descriptionEn: "",
};

export function AdminCoursesPanel({
  lang,
  adminFetch,
  notify,
  onMutated,
}: AdminPanelProps) {
  const [courses, setCourses] = useState<CmsCourseRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | CmsCourseStatus>("all");

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CourseFormState>(EMPTY_COURSE_FORM);
  const [saving, setSaving] = useState(false);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter !== "all") params.set("status", statusFilter);
      const res = await adminFetch(`/api/admin/courses?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setCourses(Array.isArray(data.courses) ? data.courses : []);
      }
    } catch {
      // handled in adminFetch
    } finally {
      setLoading(false);
    }
  }, [adminFetch, search, statusFilter]);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = form.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!cleanSlug) {
      notify("err", "Valid course slug is required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        slug: cleanSlug,
        group: form.group,
        status: form.status,
        isFeatured: form.isFeatured,
        sortOrder: Number(form.sortOrder) || 50,
        title: {
          bn: form.titleBn.trim() || form.titleEn.trim(),
          en: form.titleEn.trim() || form.titleBn.trim(),
        },
        shortTitle: form.shortTitle.trim() || form.titleEn.trim() || cleanSlug,
        level: form.level.trim() || "Beginner → Advanced",
        tagline: {
          bn: form.taglineBn.trim() || form.taglineEn.trim(),
          en: form.taglineEn.trim() || form.taglineBn.trim(),
        },
        description: {
          bn: form.descriptionBn.trim() || form.taglineBn.trim() || form.titleBn.trim(),
          en: form.descriptionEn.trim() || form.taglineEn.trim() || form.titleEn.trim(),
        },
      };

      const res = await adminFetch("/api/admin/courses", {
        method: form.isEdit ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save course");

      notify(
        "ok",
        form.isEdit
          ? `Course "${cleanSlug}" updated & revalidated.`
          : `Course "${cleanSlug}" created & published.`
      );
      setShowForm(false);
      setForm(EMPTY_COURSE_FORM);
      await loadCourses();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save course.");
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatus = async (course: CmsCourseRecord, nextStatus: CmsCourseStatus) => {
    try {
      const res = await adminFetch("/api/admin/courses", {
        method: "PATCH",
        body: JSON.stringify({ slug: course.slug, status: nextStatus }),
      });
      if (!res.ok) throw new Error("Status update failed");
      notify("ok", `${course.slug} → ${nextStatus}`);
      await loadCourses();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update course status.");
    }
  };

  const handleDeleteOrReset = async (course: CmsCourseRecord) => {
    try {
      const res = await adminFetch(
        `/api/admin/courses?slug=${encodeURIComponent(course.slug)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed");
      notify(
        "ok",
        course.source === "cms_custom"
          ? `Deleted custom course "${course.slug}".`
          : `Reset "${course.slug}" to baseline.`
      );
      await loadCourses();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not delete course.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
            <BookOpen className="h-4 w-4 text-[var(--brand)]" />
            <span>
              {lang === "bn"
                ? `কোর্স ও মডিউল ম্যানেজার (${courses.length}টি)`
                : `Courses & Modules Manager (${courses.length})`}
            </span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "কোড পুশ ছাড়াই নতুন কোর্স তৈরি, টাইটেল/ট্যাগলাইন এডিট ও পাবলিশ/হাইড করুন।"
              : "Create new courses, edit bilingual metadata, feature, or hide/publish live via On-Demand ISR."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_COURSE_FORM);
            setShowForm((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{lang === "bn" ? "নতুন কোর্স তৈরি করুন" : "New Course"}</span>
        </button>
      </div>

      {/* Create / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-[var(--brand)]/50 bg-[var(--surface)] p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--text)]">
              {form.isEdit ? `Edit Course: ${form.slug}` : "Create New Course"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                placeholder="e.g. go-microservices"
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)] disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Short Title *
              </label>
              <input
                type="text"
                required
                value={form.shortTitle}
                onChange={(e) => setForm((p) => ({ ...p, shortTitle: e.target.value }))}
                placeholder="Go & Microservices"
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Category Group
              </label>
              <select
                value={form.group}
                onChange={(e) =>
                  setForm((p) => ({ ...p, group: e.target.value as CourseGroup }))
                }
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
              >
                {COURSE_GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label[lang]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((p) => ({ ...p, status: e.target.value as CmsCourseStatus }))
                }
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold text-[var(--text)]"
              >
                <option value="published">Published (Live)</option>
                <option value="blueprint">Blueprint (Coming Soon)</option>
                <option value="hidden">Hidden (Draft)</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Title (বাংলা) *
              </label>
              <input
                type="text"
                required
                value={form.titleBn}
                onChange={(e) => setForm((p) => ({ ...p, titleBn: e.target.value }))}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Title (English) *
              </label>
              <input
                type="text"
                required
                value={form.titleEn}
                onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Tagline (বাংলা)
              </label>
              <input
                type="text"
                value={form.taglineBn}
                onChange={(e) => setForm((p) => ({ ...p, taglineBn: e.target.value }))}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Tagline (English)
              </label>
              <input
                type="text"
                value={form.taglineEn}
                onChange={(e) => setForm((p) => ({ ...p, taglineEn: e.target.value }))}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Level Label
              </label>
              <input
                type="text"
                value={form.level}
                onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">
                Sort Order
              </label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: Number(e.target.value) }))}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)]"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm((p) => ({ ...p, isFeatured: e.target.checked }))}
                  className="h-4 w-4 accent-[var(--brand)]"
                />
                <span>Featured on Homepage</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2">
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
              <span>{form.isEdit ? "Save Changes" : "Publish Course"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Search & Status Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "bn" ? "কোর্স খুঁজুন..." : "Search courses by title or slug..."}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-sm text-[var(--text)] focus:border-[var(--brand)] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "published", "blueprint", "hidden"] as const).map((st) => (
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

      {/* Courses Table */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-10 text-sm text-[var(--text-muted)]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading courses...</span>
          </div>
        ) : courses.length === 0 ? (
          <div className="p-10 text-center text-sm text-[var(--text-muted)]">
            No courses found.
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] uppercase text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Group / Level</th>
                <th className="px-4 py-3">Lessons</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {courses.map((c) => (
                <tr key={c.slug} className="hover:bg-[var(--surface-alt)]/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[var(--text)]">{c.title[lang]}</span>
                      {c.isFeatured && (
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                      )}
                      {c.source !== "repo" && (
                        <span className="rounded bg-[var(--brand-soft)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--brand)]">
                          {c.source}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 font-mono-code text-[11px] text-[var(--text-muted)]">
                      /{c.slug}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">
                    <div className="font-semibold text-[var(--text)]">{c.group}</div>
                    <div className="text-[11px]">{c.level}</div>
                  </td>
                  <td className="px-4 py-3 font-mono-code text-[var(--text)]">
                    {c.lessonCount} L · {c.moduleCount} M
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold capitalize ${
                        c.status === "published"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : c.status === "blueprint"
                            ? "bg-amber-500/15 text-[var(--accent-amber)]"
                            : "bg-red-500/15 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/courses/${c.slug}`}
                        target="_blank"
                        className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                        title="Open Live Course Page"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          handleQuickStatus(
                            c,
                            c.status === "hidden" ? "published" : "hidden"
                          )
                        }
                        className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                        title={c.status === "hidden" ? "Publish" : "Hide"}
                      >
                        {c.status === "hidden" ? (
                          <Eye className="h-3.5 w-3.5" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setForm({
                            isEdit: true,
                            slug: c.slug,
                            group: c.group,
                            status: c.status,
                            isFeatured: c.isFeatured,
                            sortOrder: c.sortOrder,
                            titleBn: c.title.bn,
                            titleEn: c.title.en,
                            shortTitle: c.shortTitle,
                            level: c.level,
                            taglineBn: c.tagline.bn,
                            taglineEn: c.tagline.en,
                            descriptionBn: c.description.bn,
                            descriptionEn: c.description.en,
                          });
                          setShowForm(true);
                        }}
                        className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                        title="Edit Course"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      {c.source !== "repo" && (
                        <button
                          type="button"
                          onClick={() => handleDeleteOrReset(c)}
                          className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:border-red-500 hover:text-red-500 cursor-pointer"
                          title={c.source === "cms_custom" ? "Delete" : "Reset Override"}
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
