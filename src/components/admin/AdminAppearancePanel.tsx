"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  EyeOff,
  LayoutTemplate,
  Loader2,
  Megaphone,
  Menu,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { COURSES } from "@/data/courses";
import type {
  BannerAccent,
  BannerPlacement,
  PromoBanner,
} from "@/types/certification";
import type {
  AnnouncementBarConfig,
  HeroSlideConfig,
  NavItemConfig,
  SiteSettings,
} from "@/types/cms";
import type { AdminPanelProps } from "./AdminCoursesPanel";

interface BannerFormState {
  id?: string;
  placement: BannerPlacement;
  targetCourseSlug: string;
  badgeBn: string;
  badgeEn: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
  ctaLabelBn: string;
  ctaLabelEn: string;
  ctaHref: string;
  accent: BannerAccent;
  priority: number;
  isActive: boolean;
}

const EMPTY_BANNER: BannerFormState = {
  placement: "course_right_rail",
  targetCourseSlug: "",
  badgeBn: "১-অন-১ মেন্টরশিপ",
  badgeEn: "1-on-1 Mentorship",
  titleBn: "সিনিয়র ইঞ্জিনিয়ারের সাথে রোডম্যাপ অডিট",
  titleEn: "1-on-1 Roadmap Audit with a Senior Engineer",
  bodyBn: "আপনার CV, GitHub ও প্রোজেক্ট রিভিউ করে নিন ৪৫ মিনিটের লাইভ জুম কলে।",
  bodyEn: "Get your CV, GitHub, and architecture reviewed in a 45-min live Zoom call.",
  ctaLabelBn: "সেশন বুক করুন",
  ctaLabelEn: "Book Session",
  ctaHref: "/mentorship",
  accent: "emerald",
  priority: 10,
  isActive: true,
};

export function AdminAppearancePanel({
  lang,
  adminFetch,
  notify,
  onMutated,
}: AdminPanelProps) {
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);

  const [announcement, setAnnouncement] = useState<AnnouncementBarConfig>({
    enabled: false,
    badge: { bn: "নতুন", en: "NEW" },
    text: { bn: "", en: "" },
    ctaLabel: { bn: "দেখুন", en: "Explore" },
    href: "/mentorship",
  });
  const [navItems, setNavItems] = useState<NavItemConfig[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlideConfig[]>([]);

  // Right-Rail Banners
  const [banners, setBanners] = useState<PromoBanner[]>([]);
  const [showBannerForm, setShowBannerForm] = useState(false);
  const [bannerForm, setBannerForm] = useState<BannerFormState>(EMPTY_BANNER);
  const [savingBanner, setSavingBanner] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [sRes, bRes] = await Promise.all([
        adminFetch("/api/admin/settings"),
        adminFetch("/api/admin/banners"),
      ]);
      if (sRes.ok) {
        const sData = await sRes.json();
        const settings: SiteSettings | undefined = sData.settings;
        if (settings) {
          setAnnouncement(settings.announcementBar);
          setNavItems(
            [...(settings.navigation ?? [])].sort((a, b) => a.order - b.order)
          );
          setHeroSlides(settings.homepageHero ?? []);
        }
      }
      if (bRes.ok) {
        const bData = await bRes.json();
        setBanners(Array.isArray(bData.banners) ? bData.banners : []);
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

  const patchSettings = async (patch: Partial<SiteSettings>, label: string) => {
    setSavingSettings(true);
    try {
      const res = await adminFetch("/api/admin/settings", {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Settings save failed");
      notify("ok", `${label} saved & live!`);
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  const moveNav = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= navItems.length) return;
    const next = [...navItems];
    const tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    setNavItems(next.map((item, idx) => ({ ...item, order: idx + 1 })));
  };

  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingBanner(true);
    try {
      const payload = {
        id: bannerForm.id,
        placement: bannerForm.placement,
        targetCourseSlug: bannerForm.targetCourseSlug.trim() || null,
        badge: {
          bn: bannerForm.badgeBn.trim() || bannerForm.badgeEn.trim(),
          en: bannerForm.badgeEn.trim() || bannerForm.badgeBn.trim(),
        },
        title: {
          bn: bannerForm.titleBn.trim() || bannerForm.titleEn.trim(),
          en: bannerForm.titleEn.trim() || bannerForm.titleBn.trim(),
        },
        body: {
          bn: bannerForm.bodyBn.trim() || bannerForm.bodyEn.trim(),
          en: bannerForm.bodyEn.trim() || bannerForm.bodyBn.trim(),
        },
        ctaLabel: {
          bn: bannerForm.ctaLabelBn.trim() || bannerForm.ctaLabelEn.trim(),
          en: bannerForm.ctaLabelEn.trim() || bannerForm.ctaLabelBn.trim(),
        },
        ctaHref: bannerForm.ctaHref.trim() || "/mentorship",
        accent: bannerForm.accent,
        priority: Number(bannerForm.priority) || 10,
        isActive: bannerForm.isActive,
      };

      const isEdit = Boolean(bannerForm.id);
      const res = await adminFetch("/api/admin/banners", {
        method: isEdit ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Banner save failed");
      notify("ok", isEdit ? "Banner updated." : "New right-rail banner created.");
      setShowBannerForm(false);
      setBannerForm(EMPTY_BANNER);
      await loadAll();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save banner.");
    } finally {
      setSavingBanner(false);
    }
  };

  const handleToggleBanner = async (b: PromoBanner) => {
    try {
      const res = await adminFetch("/api/admin/banners", {
        method: "PATCH",
        body: JSON.stringify({ id: b.id, isActive: !b.isActive }),
      });
      if (!res.ok) throw new Error("Toggle failed");
      notify("ok", `Banner ${!b.isActive ? "activated" : "paused"}.`);
      await loadAll();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not toggle banner.");
    }
  };

  const handleDeleteBanner = async (id: string) => {
    try {
      const res = await adminFetch(`/api/admin/banners?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      notify("ok", "Banner deleted.");
      await loadAll();
      onMutated?.();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not delete banner.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-12 text-sm text-[var(--text-muted)]">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading appearance settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. Top Announcement Bar */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
            <Megaphone className="h-4 w-4 text-[var(--brand)]" />
            <span>
              {lang === "bn" ? "টপ অ্যানাউন্সমেন্ট বার" : "Top Announcement Bar"}
            </span>
          </h3>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text)] cursor-pointer">
            <input
              type="checkbox"
              checked={announcement.enabled}
              onChange={(e) =>
                setAnnouncement((p) => ({ ...p, enabled: e.target.checked }))
              }
              className="h-4 w-4 accent-[var(--brand)]"
            />
            <span>{announcement.enabled ? "Enabled (Live)" : "Disabled"}</span>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Badge (বাংলা)"
            value={announcement.badge.bn}
            onChange={(e) =>
              setAnnouncement((p) => ({ ...p, badge: { ...p.badge, bn: e.target.value } }))
            }
            className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder="Badge (English)"
            value={announcement.badge.en}
            onChange={(e) =>
              setAnnouncement((p) => ({ ...p, badge: { ...p.badge, en: e.target.value } }))
            }
            className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder="Announcement Text (বাংলা)"
            value={announcement.text.bn}
            onChange={(e) =>
              setAnnouncement((p) => ({ ...p, text: { ...p.text, bn: e.target.value } }))
            }
            className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder="Announcement Text (English)"
            value={announcement.text.en}
            onChange={(e) =>
              setAnnouncement((p) => ({ ...p, text: { ...p.text, en: e.target.value } }))
            }
            className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder="CTA Label (বাংলা)"
            value={announcement.ctaLabel.bn}
            onChange={(e) =>
              setAnnouncement((p) => ({
                ...p,
                ctaLabel: { ...p.ctaLabel, bn: e.target.value },
              }))
            }
            className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder="CTA Label (English)"
            value={announcement.ctaLabel.en}
            onChange={(e) =>
              setAnnouncement((p) => ({
                ...p,
                ctaLabel: { ...p.ctaLabel, en: e.target.value },
              }))
            }
            className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            placeholder="Target URL (e.g. /mentorship)"
            value={announcement.href}
            onChange={(e) => setAnnouncement((p) => ({ ...p, href: e.target.value }))}
            className="flex-1 min-w-[200px] rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs text-[var(--text)]"
          />
          <button
            type="button"
            disabled={savingSettings}
            onClick={() => patchSettings({ announcementBar: announcement }, "Announcement Bar")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Announcement Bar</span>
          </button>
        </div>
      </section>

      {/* 2. Navbar Menu Order & Visibility */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
            <Menu className="h-4 w-4 text-[var(--brand)]" />
            <span>
              {lang === "bn" ? "নেভবার মেনু অর্ডার ও ভিজিবিলিটি" : "Navbar Menu Order & Visibility"}
            </span>
          </h3>
          <button
            type="button"
            disabled={savingSettings}
            onClick={() => patchSettings({ navigation: navItems }, "Navbar Menu")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-1.5 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Menu</span>
          </button>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border)]">
          {navItems.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 p-3"
            >
              <div className="flex items-center gap-2">
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveNav(idx, -1)}
                    className="rounded border border-[var(--border)] p-0.5 text-[var(--text-muted)] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === navItems.length - 1}
                    onClick={() => moveNav(idx, 1)}
                    className="rounded border border-[var(--border)] p-0.5 text-[var(--text-muted)] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="h-3 w-3" />
                  </button>
                </div>
                <span className="font-mono-code text-xs font-bold text-[var(--brand)]">
                  {item.href}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={item.bn}
                  onChange={(e) => {
                    const next = [...navItems];
                    next[idx] = { ...next[idx], bn: e.target.value };
                    setNavItems(next);
                  }}
                  className="w-32 rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1 text-xs text-[var(--text)]"
                />
                <input
                  type="text"
                  value={item.en}
                  onChange={(e) => {
                    const next = [...navItems];
                    next[idx] = { ...next[idx], en: e.target.value };
                    setNavItems(next);
                  }}
                  className="w-28 rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1 text-xs text-[var(--text)]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = [...navItems];
                    next[idx] = { ...next[idx], visible: !next[idx].visible };
                    setNavItems(next);
                  }}
                  className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    item.visible
                      ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                      : "border-[var(--border)] text-[var(--text-muted)]"
                  }`}
                >
                  {item.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  <span>{item.visible ? "Visible" : "Hidden"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Homepage Hero Slides */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
            <Sparkles className="h-4 w-4 text-[var(--brand)]" />
            <span>
              {lang === "bn"
                ? `হোমপেজ হিরো স্লাইডার (${heroSlides.length})`
                : `Homepage Hero Slides (${heroSlides.length})`}
            </span>
          </h3>
          <button
            type="button"
            disabled={savingSettings}
            onClick={() => patchSettings({ homepageHero: heroSlides }, "Homepage Hero Slides")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-1.5 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Hero Slides</span>
          </button>
        </div>

        <div className="space-y-4">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/50 p-4 space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="font-mono-code text-[var(--brand)]">
                  Slide #{idx + 1} · {slide.id}
                </span>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={slide.isActive !== false}
                    onChange={(e) => {
                      const next = [...heroSlides];
                      next[idx] = { ...next[idx], isActive: e.target.checked };
                      setHeroSlides(next);
                    }}
                    className="h-3.5 w-3.5 accent-[var(--brand)]"
                  />
                  <span>Active</span>
                </label>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Title (বাংলা)"
                  value={slide.title.bn}
                  onChange={(e) => {
                    const next = [...heroSlides];
                    next[idx] = {
                      ...next[idx],
                      title: { ...next[idx].title, bn: e.target.value },
                    };
                    setHeroSlides(next);
                  }}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
                />
                <input
                  type="text"
                  placeholder="Title (English)"
                  value={slide.title.en}
                  onChange={(e) => {
                    const next = [...heroSlides];
                    next[idx] = {
                      ...next[idx],
                      title: { ...next[idx].title, en: e.target.value },
                    };
                    setHeroSlides(next);
                  }}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
                />
                <input
                  type="text"
                  placeholder="Subtitle (বাংলা)"
                  value={slide.subtitle.bn}
                  onChange={(e) => {
                    const next = [...heroSlides];
                    next[idx] = {
                      ...next[idx],
                      subtitle: { ...next[idx].subtitle, bn: e.target.value },
                    };
                    setHeroSlides(next);
                  }}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
                />
                <input
                  type="text"
                  placeholder="Subtitle (English)"
                  value={slide.subtitle.en}
                  onChange={(e) => {
                    const next = [...heroSlides];
                    next[idx] = {
                      ...next[idx],
                      subtitle: { ...next[idx].subtitle, en: e.target.value },
                    };
                    setHeroSlides(next);
                  }}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
                />
                <input
                  type="text"
                  placeholder="Primary CTA Href"
                  value={slide.primaryHref}
                  onChange={(e) => {
                    const next = [...heroSlides];
                    next[idx] = { ...next[idx], primaryHref: e.target.value };
                    setHeroSlides(next);
                  }}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-code text-xs text-[var(--text)]"
                />
                <input
                  type="text"
                  placeholder="Secondary CTA Href"
                  value={slide.secondaryHref}
                  onChange={(e) => {
                    const next = [...heroSlides];
                    next[idx] = { ...next[idx], secondaryHref: e.target.value };
                    setHeroSlides(next);
                  }}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-code text-xs text-[var(--text)]"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Right-Rail Promo Banners (W3Schools Style) */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
              <LayoutTemplate className="h-4 w-4 text-[var(--brand)]" />
              <span>
                {lang === "bn"
                  ? "W3Schools-স্টাইল রাইট-রেইল ব্যানার"
                  : "W3Schools-Style Right-Rail Banners"}
              </span>
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === "bn"
                ? "কোর্স ও লেসন পেজের ডানদিকে দেখানো ব্যানারগুলো এখান থেকে কন্ট্রোল করুন।"
                : "Manage mentorship, Gold Certificate, and exam promo cards on Course & Lesson right rails."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setBannerForm(EMPTY_BANNER);
              setShowBannerForm((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{lang === "bn" ? "নতুন ব্যানার" : "New Banner"}</span>
          </button>
        </div>

        {showBannerForm && (
          <form
            onSubmit={handleSaveBanner}
            className="rounded-xl border border-[var(--brand)]/50 bg-[var(--surface-alt)]/50 p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[var(--text)]">
                {bannerForm.id ? "Edit Banner" : "Create New Banner"}
              </h4>
              <button
                type="button"
                onClick={() => setShowBannerForm(false)}
                className="text-[var(--text-muted)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-4">
              <select
                value={bannerForm.placement}
                onChange={(e) =>
                  setBannerForm((p) => ({
                    ...p,
                    placement: e.target.value as BannerPlacement,
                  }))
                }
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text)]"
              >
                <option value="course_right_rail">course_right_rail</option>
                <option value="lesson_right_rail">lesson_right_rail</option>
                <option value="course_footer">course_footer</option>
              </select>
              <select
                value={bannerForm.targetCourseSlug}
                onChange={(e) =>
                  setBannerForm((p) => ({ ...p, targetCourseSlug: e.target.value }))
                }
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text)]"
              >
                <option value="">All Courses</option>
                {COURSES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.slug}
                  </option>
                ))}
              </select>
              <select
                value={bannerForm.accent}
                onChange={(e) =>
                  setBannerForm((p) => ({ ...p, accent: e.target.value as BannerAccent }))
                }
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text)]"
              >
                <option value="emerald">Emerald</option>
                <option value="amber">Amber (Gold)</option>
                <option value="navy">Navy</option>
              </select>
              <input
                type="number"
                value={bannerForm.priority}
                onChange={(e) =>
                  setBannerForm((p) => ({ ...p, priority: Number(e.target.value) }))
                }
                placeholder="Priority"
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--text)]"
              />
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Badge (বাংলা)"
                value={bannerForm.badgeBn}
                onChange={(e) => setBannerForm((p) => ({ ...p, badgeBn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
              <input
                type="text"
                placeholder="Badge (English)"
                value={bannerForm.badgeEn}
                onChange={(e) => setBannerForm((p) => ({ ...p, badgeEn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
              <input
                type="text"
                required
                placeholder="Title (বাংলা)"
                value={bannerForm.titleBn}
                onChange={(e) => setBannerForm((p) => ({ ...p, titleBn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
              <input
                type="text"
                required
                placeholder="Title (English)"
                value={bannerForm.titleEn}
                onChange={(e) => setBannerForm((p) => ({ ...p, titleEn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
              <textarea
                rows={2}
                placeholder="Body (বাংলা)"
                value={bannerForm.bodyBn}
                onChange={(e) => setBannerForm((p) => ({ ...p, bodyBn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
              <textarea
                rows={2}
                placeholder="Body (English)"
                value={bannerForm.bodyEn}
                onChange={(e) => setBannerForm((p) => ({ ...p, bodyEn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
              <input
                type="text"
                placeholder="CTA Label (বাংলা)"
                value={bannerForm.ctaLabelBn}
                onChange={(e) => setBannerForm((p) => ({ ...p, ctaLabelBn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
              <input
                type="text"
                placeholder="CTA Label (English)"
                value={bannerForm.ctaLabelEn}
                onChange={(e) => setBannerForm((p) => ({ ...p, ctaLabelEn: e.target.value }))}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="text"
                required
                placeholder="CTA Href (e.g. /mentorship)"
                value={bannerForm.ctaHref}
                onChange={(e) => setBannerForm((p) => ({ ...p, ctaHref: e.target.value }))}
                className="flex-1 min-w-[200px] rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-code text-xs text-[var(--text)]"
              />
              <button
                type="submit"
                disabled={savingBanner}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
              >
                {savingBanner ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                <span>{bannerForm.id ? "Update Banner" : "Save Banner"}</span>
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {banners.map((b) => (
            <div
              key={b.id}
              className={`flex flex-col justify-between rounded-xl border p-4 ${
                b.isActive
                  ? "border-[var(--border)] bg-[var(--surface-alt)]/40"
                  : "border-dashed border-[var(--border)] opacity-70"
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="rounded-full bg-[var(--brand-soft)] px-2 py-0.5 text-[var(--brand)]">
                    {b.badge[lang]}
                  </span>
                  <span className="font-mono-code text-[var(--text-muted)]">
                    P{b.priority} · {b.placement}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text)]">{b.title[lang]}</h4>
                <p className="text-xs text-[var(--text-muted)]">{b.body[lang]}</p>
                <p className="font-mono-code text-[11px] text-[var(--brand)]">
                  {b.ctaLabel[lang]} → {b.ctaHref}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5">
                <button
                  type="button"
                  onClick={() => handleToggleBanner(b)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold cursor-pointer ${
                    b.isActive
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                  }`}
                >
                  {b.isActive ? "Active" : "Paused"}
                </button>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setBannerForm({
                        id: b.id,
                        placement: b.placement,
                        targetCourseSlug: b.targetCourseSlug ?? "",
                        badgeBn: b.badge.bn,
                        badgeEn: b.badge.en,
                        titleBn: b.title.bn,
                        titleEn: b.title.en,
                        bodyBn: b.body.bn,
                        bodyEn: b.body.en,
                        ctaLabelBn: b.ctaLabel.bn,
                        ctaLabelEn: b.ctaLabel.en,
                        ctaHref: b.ctaHref,
                        accent: b.accent,
                        priority: b.priority,
                        isActive: b.isActive,
                      });
                      setShowBannerForm(true);
                    }}
                    className="rounded border border-[var(--border)] p-1 text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteBanner(b.id)}
                    className="rounded border border-[var(--border)] p-1 text-[var(--text-muted)] hover:border-red-500 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
