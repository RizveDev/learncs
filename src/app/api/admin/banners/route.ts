import { NextResponse, type NextRequest } from "next/server";
import type { BannerAccent, BannerPlacement, PromoBanner } from "@/types/certification";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { fallbackStore } from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

function mapDbBanner(row: Record<string, unknown>): PromoBanner {
  const placementRaw = String(row.placement ?? "course_right_rail");
  const placement: BannerPlacement =
    placementRaw === "lesson_right_rail" || placementRaw === "course_footer"
      ? placementRaw
      : "course_right_rail";

  const accentRaw = String(row.accent ?? "emerald");
  const accent: BannerAccent =
    accentRaw === "amber" || accentRaw === "navy" ? accentRaw : "emerald";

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
    ctaHref: String(row.cta_href ?? "/mentorship"),
    accent,
    isActive: Boolean(row.is_active ?? true),
    priority: Number(row.priority ?? 10),
  };
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("promo_banners")
        .select("*")
        .order("priority", { ascending: true });

      if (!error && data) {
        return NextResponse.json({
          banners: data.map((r) => mapDbBanner(r as Record<string, unknown>)),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  return NextResponse.json({
    banners: fallbackStore.listBanners({ activeOnly: false }),
    storageMode: "fallback",
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Partial<PromoBanner>;
  try {
    body = (await req.json()) as Partial<PromoBanner>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.title?.en && !body.title?.bn) {
    return NextResponse.json({ error: "Banner title is required." }, { status: 400 });
  }

  const payload: Omit<PromoBanner, "id"> = {
    placement:
      body.placement === "lesson_right_rail" || body.placement === "course_footer"
        ? body.placement
        : "course_right_rail",
    targetCourseSlug: body.targetCourseSlug?.trim() || null,
    badge: {
      bn: body.badge?.bn?.trim() || body.badge?.en?.trim() || "প্রো",
      en: body.badge?.en?.trim() || body.badge?.bn?.trim() || "PRO",
    },
    title: {
      bn: body.title?.bn?.trim() || body.title?.en?.trim() || "",
      en: body.title?.en?.trim() || body.title?.bn?.trim() || "",
    },
    body: {
      bn: body.body?.bn?.trim() || body.body?.en?.trim() || "",
      en: body.body?.en?.trim() || body.body?.bn?.trim() || "",
    },
    ctaLabel: {
      bn: body.ctaLabel?.bn?.trim() || body.ctaLabel?.en?.trim() || "বিস্তারিত",
      en: body.ctaLabel?.en?.trim() || body.ctaLabel?.bn?.trim() || "Learn More",
    },
    ctaHref: body.ctaHref?.trim() || "/mentorship",
    accent:
      body.accent === "amber" || body.accent === "navy" ? body.accent : "emerald",
    isActive: body.isActive ?? true,
    priority: Number.isFinite(Number(body.priority)) ? Number(body.priority) : 10,
  };

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("promo_banners")
        .insert({
          placement: payload.placement,
          target_course_slug: payload.targetCourseSlug,
          badge_bn: payload.badge.bn,
          badge_en: payload.badge.en,
          title_bn: payload.title.bn,
          title_en: payload.title.en,
          body_bn: payload.body.bn,
          body_en: payload.body.en,
          cta_label_bn: payload.ctaLabel.bn,
          cta_label_en: payload.ctaLabel.en,
          cta_href: payload.ctaHref,
          accent: payload.accent,
          is_active: payload.isActive,
          priority: payload.priority,
        })
        .select("*")
        .single();

      if (!error && data) {
        return NextResponse.json(
          { banner: mapDbBanner(data as Record<string, unknown>), storageMode: "supabase" },
          { status: 201 },
        );
      }
    } catch {
      // Fall back below
    }
  }

  const banner = fallbackStore.createBanner(payload);
  return NextResponse.json({ banner, storageMode: "fallback" }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Partial<PromoBanner> & { id?: string };
  try {
    body = (await req.json()) as Partial<PromoBanner> & { id?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json({ error: "Banner id is required." }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("banner-")) {
    try {
      const patch: Record<string, unknown> = {};
      if (body.placement) patch.placement = body.placement;
      if (body.targetCourseSlug !== undefined) patch.target_course_slug = body.targetCourseSlug;
      if (body.badge) {
        patch.badge_bn = body.badge.bn;
        patch.badge_en = body.badge.en;
      }
      if (body.title) {
        patch.title_bn = body.title.bn;
        patch.title_en = body.title.en;
      }
      if (body.body) {
        patch.body_bn = body.body.bn;
        patch.body_en = body.body.en;
      }
      if (body.ctaLabel) {
        patch.cta_label_bn = body.ctaLabel.bn;
        patch.cta_label_en = body.ctaLabel.en;
      }
      if (typeof body.ctaHref === "string") patch.cta_href = body.ctaHref;
      if (body.accent) patch.accent = body.accent;
      if (typeof body.isActive === "boolean") patch.is_active = body.isActive;
      if (typeof body.priority === "number") patch.priority = body.priority;

      const { data, error } = await supabaseAdmin
        .from("promo_banners")
        .update(patch)
        .eq("id", id)
        .select("*")
        .maybeSingle();

      if (!error && data) {
        return NextResponse.json({
          banner: mapDbBanner(data as Record<string, unknown>),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  const updated = fallbackStore.updateBanner(id, body);
  if (!updated) {
    return NextResponse.json({ error: "Banner not found." }, { status: 404 });
  }
  return NextResponse.json({ banner: updated, storageMode: "fallback" });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let id = req.nextUrl.searchParams.get("id")?.trim() || "";
  if (!id) {
    try {
      const body = (await req.json()) as { id?: string };
      id = typeof body.id === "string" ? body.id.trim() : "";
    } catch {
      // ignore
    }
  }

  if (!id) {
    return NextResponse.json({ error: "Banner id is required." }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("banner-")) {
    try {
      const { error } = await supabaseAdmin.from("promo_banners").delete().eq("id", id);
      if (!error) {
        return NextResponse.json({ deleted: true, id, storageMode: "supabase" });
      }
    } catch {
      // Fall back below
    }
  }

  const deleted = fallbackStore.deleteBanner(id);
  if (!deleted) {
    return NextResponse.json({ error: "Banner not found." }, { status: 404 });
  }
  return NextResponse.json({ deleted: true, id, storageMode: "fallback" });
}
