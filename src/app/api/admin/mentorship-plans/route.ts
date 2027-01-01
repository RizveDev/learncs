import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import type { MentorshipPlan, MentorshipPlanType } from "@/types/certification";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { fallbackStore } from "@/lib/exam-fallback";
import { logAdminAudit } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

function mapDbPlan(row: Record<string, unknown>): MentorshipPlan {
  const rawFeatures = Array.isArray(row.features_json) ? row.features_json : [];
  const features = rawFeatures.map((f) => {
    const obj = (f && typeof f === "object" ? f : {}) as Record<string, unknown>;
    return {
      bn: String(obj.bn ?? obj.en ?? ""),
      en: String(obj.en ?? obj.bn ?? ""),
    };
  });

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: {
      bn: String(row.title_bn ?? ""),
      en: String(row.title_en ?? ""),
    },
    description: {
      bn: String(row.description_bn ?? ""),
      en: String(row.description_en ?? ""),
    },
    planType:
      row.plan_type === "live_interview_cert" ? "live_interview_cert" : "mentorship",
    durationLabel: {
      bn: String(row.duration_label_bn ?? ""),
      en: String(row.duration_label_en ?? ""),
    },
    priceBdt: Number(row.price_bdt ?? 0),
    priceUsd: Number(row.price_usd ?? 0),
    features,
    calLink: row.cal_link ? String(row.cal_link) : null,
    isActive: Boolean(row.is_active ?? true),
    sortOrder: Number(row.sort_order ?? 10),
  };
}

function safeRevalidateMentorship() {
  try {
    revalidatePath("/mentorship");
  } catch {
    // ignore
  }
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
        .from("mentorship_plans")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data) {
        return NextResponse.json({
          plans: data.map((r) => mapDbPlan(r as Record<string, unknown>)),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  return NextResponse.json({
    plans: fallbackStore.listPlans(true),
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

  let body: Partial<MentorshipPlan>;
  try {
    body = (await req.json()) as Partial<MentorshipPlan>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const slug = (body.slug ?? "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
  if (!slug || (!body.title?.en && !body.title?.bn)) {
    return NextResponse.json(
      { error: "slug and title are required." },
      { status: 400 },
    );
  }

  const planType: MentorshipPlanType =
    body.planType === "live_interview_cert" ? "live_interview_cert" : "mentorship";
  const payload: Omit<MentorshipPlan, "id"> = {
    slug,
    title: {
      bn: body.title?.bn?.trim() || body.title?.en?.trim() || slug,
      en: body.title?.en?.trim() || body.title?.bn?.trim() || slug,
    },
    description: {
      bn: body.description?.bn?.trim() || body.description?.en?.trim() || "",
      en: body.description?.en?.trim() || body.description?.bn?.trim() || "",
    },
    planType,
    durationLabel: {
      bn: body.durationLabel?.bn?.trim() || "৪৫ মিনিট · লাইভ Zoom",
      en: body.durationLabel?.en?.trim() || "45 min · Live Zoom",
    },
    priceBdt: Math.max(0, Math.round(Number(body.priceBdt ?? 1000))),
    priceUsd: Math.max(0, Math.round(Number(body.priceUsd ?? 12))),
    features: Array.isArray(body.features) ? body.features : [],
    calLink: body.calLink?.trim() || null,
    isActive: body.isActive ?? true,
    sortOrder: Number.isFinite(Number(body.sortOrder)) ? Number(body.sortOrder) : 10,
  };

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("mentorship_plans")
        .insert({
          slug: payload.slug,
          title_bn: payload.title.bn,
          title_en: payload.title.en,
          description_bn: payload.description.bn,
          description_en: payload.description.en,
          plan_type: payload.planType,
          duration_label_bn: payload.durationLabel.bn,
          duration_label_en: payload.durationLabel.en,
          price_bdt: payload.priceBdt,
          price_usd: payload.priceUsd,
          features_json: payload.features,
          cal_link: payload.calLink,
          is_active: payload.isActive,
          sort_order: payload.sortOrder,
        })
        .select("*")
        .single();

      if (!error && data) {
        const plan = mapDbPlan(data as Record<string, unknown>);
        await logAdminAudit({
          actor: auth.user,
          action: "mentorship_plan.create",
          entityType: "mentorship_plan",
          entityId: plan.slug,
          diffSummary: `Created plan "${plan.title.en}" (BDT ${plan.priceBdt} / $${plan.priceUsd})`,
        });
        safeRevalidateMentorship();
        return NextResponse.json({ plan, storageMode: "supabase" }, { status: 201 });
      }
    } catch {
      // Fall back below
    }
  }

  const plan = fallbackStore.createPlan(payload);
  await logAdminAudit({
    actor: auth.user,
    action: "mentorship_plan.create",
    entityType: "mentorship_plan",
    entityId: plan.slug,
    diffSummary: `Created plan "${plan.title.en}" (BDT ${plan.priceBdt} / $${plan.priceUsd})`,
  });
  safeRevalidateMentorship();
  return NextResponse.json({ plan, storageMode: "fallback" }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Partial<MentorshipPlan> & { id?: string };
  try {
    body = (await req.json()) as Partial<MentorshipPlan> & { id?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json({ error: "Plan id is required." }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("plan-")) {
    try {
      const patch: Record<string, unknown> = {};
      if (body.title) {
        patch.title_bn = body.title.bn;
        patch.title_en = body.title.en;
      }
      if (body.description) {
        patch.description_bn = body.description.bn;
        patch.description_en = body.description.en;
      }
      if (body.durationLabel) {
        patch.duration_label_bn = body.durationLabel.bn;
        patch.duration_label_en = body.durationLabel.en;
      }
      if (body.planType) patch.plan_type = body.planType;
      if (typeof body.priceBdt === "number") patch.price_bdt = Math.max(0, Math.round(body.priceBdt));
      if (typeof body.priceUsd === "number") patch.price_usd = Math.max(0, Math.round(body.priceUsd));
      if (Array.isArray(body.features)) patch.features_json = body.features;
      if (body.calLink !== undefined) patch.cal_link = body.calLink;
      if (typeof body.isActive === "boolean") patch.is_active = body.isActive;
      if (typeof body.sortOrder === "number") patch.sort_order = body.sortOrder;

      const { data, error } = await supabaseAdmin
        .from("mentorship_plans")
        .update(patch)
        .eq("id", id)
        .select("*")
        .maybeSingle();

      if (!error && data) {
        const plan = mapDbPlan(data as Record<string, unknown>);
        await logAdminAudit({
          actor: auth.user,
          action: "mentorship_plan.update",
          entityType: "mentorship_plan",
          entityId: plan.slug,
          diffSummary: `Updated plan "${plan.title.en}" (BDT ${plan.priceBdt} / $${plan.priceUsd}, active=${plan.isActive})`,
        });
        safeRevalidateMentorship();
        return NextResponse.json({ plan, storageMode: "supabase" });
      }
    } catch {
      // Fall back below
    }
  }

  const updated = fallbackStore.updatePlan(id, body);
  if (!updated) {
    return NextResponse.json({ error: "Plan not found." }, { status: 404 });
  }
  await logAdminAudit({
    actor: auth.user,
    action: "mentorship_plan.update",
    entityType: "mentorship_plan",
    entityId: updated.slug,
    diffSummary: `Updated plan "${updated.title.en}" (BDT ${updated.priceBdt} / $${updated.priceUsd}, active=${updated.isActive})`,
  });
  safeRevalidateMentorship();
  return NextResponse.json({ plan: updated, storageMode: "fallback" });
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
    return NextResponse.json({ error: "Plan id is required." }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("plan-")) {
    try {
      const { error } = await supabaseAdmin.from("mentorship_plans").delete().eq("id", id);
      if (!error) {
        await logAdminAudit({
          actor: auth.user,
          action: "mentorship_plan.delete",
          entityType: "mentorship_plan",
          entityId: id,
          diffSummary: `Deleted mentorship plan ${id}`,
        });
        safeRevalidateMentorship();
        return NextResponse.json({ deleted: true, id, storageMode: "supabase" });
      }
    } catch {
      // Fall back below
    }
  }

  const deleted = fallbackStore.deletePlan(id);
  if (!deleted) {
    return NextResponse.json({ error: "Plan not found." }, { status: 404 });
  }
  await logAdminAudit({
    actor: auth.user,
    action: "mentorship_plan.delete",
    entityType: "mentorship_plan",
    entityId: id,
    diffSummary: `Deleted mentorship plan ${id}`,
  });
  safeRevalidateMentorship();
  return NextResponse.json({ deleted: true, id, storageMode: "fallback" });
}
