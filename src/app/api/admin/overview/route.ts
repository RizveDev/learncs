import { NextResponse, type NextRequest } from "next/server";
import type { AdminOverviewStats } from "@/types/certification";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { fallbackStore } from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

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
      const [qRes, attRes, certRes, bookRes, bannerRes] = await Promise.all([
        supabaseAdmin.from("exam_questions").select("course_slug, is_active"),
        supabaseAdmin.from("exam_attempts").select("passed"),
        supabaseAdmin.from("certificates").select("tier, status"),
        supabaseAdmin.from("mentorship_bookings").select("status, amount_paid, currency"),
        supabaseAdmin.from("promo_banners").select("is_active"),
      ]);

      if (!qRes.error && !attRes.error && !certRes.error && !bookRes.error && !bannerRes.error) {
        const questions = qRes.data ?? [];
        const activeQuestions = questions.filter((q) => q.is_active);
        const coursesWithQuestions = new Set(activeQuestions.map((q) => q.course_slug)).size;
        const attempts = attRes.data ?? [];
        const activeCerts = (certRes.data ?? []).filter((c) => c.status === "active");
        const bookings = bookRes.data ?? [];
        const pendingBookings = bookings.filter((b) => b.status === "pending").length;
        const approvedBookings = bookings.filter((b) =>
          ["approved", "scheduled", "completed"].includes(String(b.status)),
        );
        const totalRevenueBdt = approvedBookings.reduce(
          (sum, b) =>
            sum +
            (b.currency === "USD" ? Number(b.amount_paid ?? 0) * 120 : Number(b.amount_paid ?? 0)),
          0,
        );

        const stats: AdminOverviewStats = {
          totalQuestions: questions.length,
          activeQuestions: activeQuestions.length,
          coursesWithQuestions,
          totalAttempts: attempts.length,
          passedAttempts: attempts.filter((a) => a.passed).length,
          totalCertificates: activeCerts.length,
          freeCertificates: activeCerts.filter((c) => c.tier === "free_exam").length,
          paidGoldCertificates: activeCerts.filter((c) => c.tier === "paid_live_interview").length,
          pendingBookings,
          approvedBookings: approvedBookings.length,
          totalRevenueBdt,
          activeBanners: (bannerRes.data ?? []).filter((b) => b.is_active).length,
          storageMode: "supabase",
        };
        return NextResponse.json({ stats });
      }
    } catch {
      // Fall back below
    }
  }

  return NextResponse.json({ stats: fallbackStore.getOverviewStats() });
}
