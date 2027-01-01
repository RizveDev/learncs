import { NextResponse, type NextRequest } from "next/server";
import type { BannerAccent, BannerPlacement, PromoBanner } from "@/types/certification";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { fallbackStore } from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

function mapDbBanner(row: Record<string, unknown>, courseSlug?: string): PromoBanner {
  const placementRaw = String(row.placement ?? "course_right_rail");
  const placement: BannerPlacement =
    placementRaw === "lesson_right_rail" || placementRaw === "course_footer"
      ? placementRaw
      : "course_right_rail";

  const accentRaw = String(row.accent ?? "emerald");
  const accent: BannerAccent =
    accentRaw === "amber" || accentRaw === "navy" ? accentRaw : "emerald";

  const rawHref = String(row.cta_href ?? "/mentorship");
  const resolvedHref = rawHref.replaceAll("{{courseSlug}}", courseSlug || "c");

  return {
    id: String(row.id),
    placement,
    targetCourseSlug: row.target_course_slug ? String(row.target_course_slug) : null,
    badge: {
      bn: String(row.badge_bn ?? ""),
      en: String(row.badge_en ?? ""),
    },
    title: {
      bn: String(row.title_bn ?? ""),
      en: String(row.title_en ?? ""),
    },
    body: {
      bn: String(row.body_bn ?? ""),
      en: String(row.body_en ?? ""),
    },
    ctaLabel: {
      bn: String(row.cta_label_bn ?? ""),
      en: String(row.cta_label_en ?? ""),
    },
    ctaHref: resolvedHref,
    accent,
    isActive: Boolean(row.is_active ?? true),
    priority: Number(row.priority ?? 10),
  };
}

export async function GET(req: NextRequest) {
  const courseSlug = req.nextUrl.searchParams.get("courseSlug")?.trim() || undefined;
  const placementParam = req.nextUrl.searchParams.get("placement")?.trim() || undefined;
  const placement: BannerPlacement | undefined =
    placementParam === "course_right_rail" ||
    placementParam === "lesson_right_rail" ||
    placementParam === "course_footer"
      ? placementParam
      : undefined;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      let query = supabaseAdmin
        .from("promo_banners")
        .select("*")
        .eq("is_active", true)
        .order("priority", { ascending: true });

      if (placement) {
        query = query.eq("placement", placement);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        const filtered = data
          .filter((r) => !courseSlug || !r.target_course_slug || r.target_course_slug === courseSlug)
          .map((r) => mapDbBanner(r as Record<string, unknown>, courseSlug));

        return NextResponse.json({
          banners: filtered,
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  return NextResponse.json({
    banners: fallbackStore.listBanners({
      activeOnly: true,
      courseSlug,
      placement,
    }),
    storageMode: "fallback",
  });
}
