import { NextResponse, type NextRequest } from "next/server";
import type { ExamConfig } from "@/types/certification";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { defaultExamConfig, fallbackStore } from "@/lib/exam-fallback";
import { COURSES } from "@/data/courses";

export const dynamic = "force-dynamic";

function mapDbConfig(row: Record<string, unknown>): ExamConfig {
  return {
    courseSlug: String(row.course_slug),
    isEnabled: Boolean(row.is_enabled ?? true),
    questionCount: Number(row.question_count ?? 35),
    passPercent: Number(row.pass_percent ?? 75),
    durationMinutes: Number(row.duration_minutes ?? 35),
    minCourseProgressPercent: Number(row.min_course_progress_percent ?? 80),
    cooldownHours: Number(row.cooldown_hours ?? 12),
    maxTabSwitches: Number(row.max_tab_switches ?? 5),
    proInterviewPriceBdt: Number(row.pro_interview_price_bdt ?? 1500),
    proInterviewPriceUsd: Number(row.pro_interview_price_usd ?? 19),
    updatedAt: typeof row.updated_at === "string" ? row.updated_at : undefined,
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

  const courseSlug = req.nextUrl.searchParams.get("courseSlug")?.trim() || undefined;
  const supabaseAdmin = getSupabaseAdmin();

  if (supabaseAdmin) {
    try {
      let query = supabaseAdmin.from("exam_configs").select("*");
      if (courseSlug) query = query.eq("course_slug", courseSlug);
      const { data, error } = await query;

      if (!error && data) {
        const bySlug = new Map<string, ExamConfig>();
        for (const r of data) {
          const cfg = mapDbConfig(r as Record<string, unknown>);
          bySlug.set(cfg.courseSlug, cfg);
        }

        const configs = courseSlug
          ? [bySlug.get(courseSlug) ?? defaultExamConfig(courseSlug)]
          : COURSES.map((c) => bySlug.get(c.slug) ?? defaultExamConfig(c.slug));

        return NextResponse.json({ configs, storageMode: "supabase" });
      }
    } catch {
      // Fall back below
    }
  }

  return NextResponse.json({
    configs: fallbackStore.listConfigs(courseSlug),
    storageMode: "fallback",
  });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Partial<ExamConfig> & { courseSlug?: string };
  try {
    body = (await req.json()) as Partial<ExamConfig> & { courseSlug?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const courseSlug = typeof body.courseSlug === "string" ? body.courseSlug.trim() : "";
  if (!courseSlug) {
    return NextResponse.json({ error: "courseSlug is required." }, { status: 400 });
  }

  const base = defaultExamConfig(courseSlug);
  const clamped: ExamConfig = {
    courseSlug,
    isEnabled: body.isEnabled ?? base.isEnabled,
    questionCount: Math.max(5, Math.min(100, Number(body.questionCount ?? base.questionCount))),
    passPercent: Math.max(40, Math.min(100, Number(body.passPercent ?? base.passPercent))),
    durationMinutes: Math.max(5, Math.min(180, Number(body.durationMinutes ?? base.durationMinutes))),
    minCourseProgressPercent: Math.max(
      0,
      Math.min(100, Number(body.minCourseProgressPercent ?? base.minCourseProgressPercent)),
    ),
    cooldownHours: Math.max(0, Math.min(168, Number(body.cooldownHours ?? base.cooldownHours))),
    maxTabSwitches: Math.max(1, Math.min(50, Number(body.maxTabSwitches ?? base.maxTabSwitches))),
    proInterviewPriceBdt: Math.max(
      0,
      Number(body.proInterviewPriceBdt ?? base.proInterviewPriceBdt),
    ),
    proInterviewPriceUsd: Math.max(
      0,
      Number(body.proInterviewPriceUsd ?? base.proInterviewPriceUsd),
    ),
    updatedAt: new Date().toISOString(),
  };

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("exam_configs")
        .upsert(
          {
            course_slug: clamped.courseSlug,
            is_enabled: clamped.isEnabled,
            question_count: clamped.questionCount,
            pass_percent: clamped.passPercent,
            duration_minutes: clamped.durationMinutes,
            min_course_progress_percent: clamped.minCourseProgressPercent,
            cooldown_hours: clamped.cooldownHours,
            max_tab_switches: clamped.maxTabSwitches,
            pro_interview_price_bdt: clamped.proInterviewPriceBdt,
            pro_interview_price_usd: clamped.proInterviewPriceUsd,
            updated_at: clamped.updatedAt,
          },
          { onConflict: "course_slug" },
        )
        .select("*")
        .single();

      if (!error && data) {
        return NextResponse.json({
          config: mapDbConfig(data as Record<string, unknown>),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  const config = fallbackStore.upsertConfig(clamped);
  return NextResponse.json({ config, storageMode: "fallback" });
}
