import { NextResponse, type NextRequest } from "next/server";
import type {
  CertificateRecord,
  CertificateStatus,
  CertificateTier,
} from "@/types/certification";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import {
  fallbackStore,
  generateCertCode,
  getCourseTitle,
} from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

function mapDbCert(row: Record<string, unknown>): CertificateRecord {
  const courseSlug = String(row.course_slug);
  return {
    id: String(row.id),
    certCode: String(row.cert_code),
    recipientName: String(row.recipient_name),
    recipientEmail: row.recipient_email ? String(row.recipient_email) : null,
    userId: row.user_id ? String(row.user_id) : null,
    courseSlug,
    courseTitle: getCourseTitle(courseSlug),
    tier: row.tier === "paid_live_interview" ? "paid_live_interview" : "free_exam",
    examAttemptId: row.exam_attempt_id ? String(row.exam_attempt_id) : null,
    scorePercent: Number(row.score_percent ?? 0),
    interviewerName: row.interviewer_name ? String(row.interviewer_name) : null,
    interviewNotes: row.interview_notes ? String(row.interview_notes) : null,
    zoomVerifiedAt: row.zoom_verified_at ? String(row.zoom_verified_at) : null,
    status: row.status === "revoked" ? "revoked" : "active",
    revokeReason: row.revoke_reason ? String(row.revoke_reason) : null,
    issuedAt: String(row.issued_at),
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
  const tierParam = req.nextUrl.searchParams.get("tier")?.trim() || undefined;
  const tier: CertificateTier | undefined =
    tierParam === "free_exam" || tierParam === "paid_live_interview"
      ? tierParam
      : undefined;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      let query = supabaseAdmin
        .from("certificates")
        .select("*")
        .order("issued_at", { ascending: false })
        .limit(200);

      if (courseSlug && courseSlug !== "all") query = query.eq("course_slug", courseSlug);
      if (tier) query = query.eq("tier", tier);

      const { data, error } = await query;
      if (!error && data) {
        return NextResponse.json({
          certificates: data.map((r) => mapDbCert(r as Record<string, unknown>)),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  return NextResponse.json({
    certificates: fallbackStore.listCertificates({ courseSlug, tier }),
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

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const recipientName =
    typeof body.recipientName === "string" ? body.recipientName.trim() : "";
  const courseSlug =
    typeof body.courseSlug === "string" ? body.courseSlug.trim() : "";
  if (!recipientName || !courseSlug) {
    return NextResponse.json(
      { error: "recipientName and courseSlug are required." },
      { status: 400 },
    );
  }

  const tier: CertificateTier =
    body.tier === "free_exam" ? "free_exam" : "paid_live_interview";
  const scorePercent = Math.max(
    0,
    Math.min(100, Math.round(Number(body.scorePercent ?? 90))),
  );
  const recipientEmail =
    typeof body.recipientEmail === "string" && body.recipientEmail.trim()
      ? body.recipientEmail.trim()
      : null;
  const interviewerName =
    typeof body.interviewerName === "string" && body.interviewerName.trim()
      ? body.interviewerName.trim()
      : auth.user?.email ?? "LearnCS Senior Interviewer";
  const interviewNotes =
    typeof body.interviewNotes === "string" && body.interviewNotes.trim()
      ? body.interviewNotes.trim()
      : null;
  const zoomVerifiedAt =
    tier === "paid_live_interview"
      ? typeof body.zoomVerifiedAt === "string" && body.zoomVerifiedAt.trim()
        ? body.zoomVerifiedAt.trim()
        : new Date().toISOString()
      : null;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const certCode = generateCertCode();
      const { data, error } = await supabaseAdmin
        .from("certificates")
        .insert({
          cert_code: certCode,
          recipient_name: recipientName,
          recipient_email: recipientEmail,
          course_slug: courseSlug,
          tier,
          score_percent: scorePercent,
          interviewer_name: tier === "paid_live_interview" ? interviewerName : null,
          interview_notes: interviewNotes,
          zoom_verified_at: zoomVerifiedAt,
          status: "active",
        })
        .select("*")
        .single();

      if (!error && data) {
        return NextResponse.json(
          { certificate: mapDbCert(data as Record<string, unknown>), storageMode: "supabase" },
          { status: 201 },
        );
      }
    } catch {
      // Fall back below
    }
  }

  const certificate = fallbackStore.issueCertificate({
    recipientName,
    recipientEmail,
    courseSlug,
    tier,
    scorePercent,
    interviewerName: tier === "paid_live_interview" ? interviewerName : null,
    interviewNotes,
    zoomVerifiedAt,
  });

  return NextResponse.json(
    { certificate, storageMode: "fallback" },
    { status: 201 },
  );
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  const status: CertificateStatus = body.status === "revoked" ? "revoked" : "active";
  const revokeReason =
    typeof body.revokeReason === "string" ? body.revokeReason.trim() : null;

  if (!id) {
    return NextResponse.json({ error: "Certificate id is required." }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("cert-")) {
    try {
      const { data, error } = await supabaseAdmin
        .from("certificates")
        .update({
          status,
          revoke_reason: status === "revoked" ? revokeReason ?? "Revoked by admin" : null,
        })
        .eq("id", id)
        .select("*")
        .maybeSingle();

      if (!error && data) {
        return NextResponse.json({
          certificate: mapDbCert(data as Record<string, unknown>),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  const updated = fallbackStore.updateCertificateStatus(id, status, revokeReason);
  if (!updated) {
    return NextResponse.json({ error: "Certificate not found." }, { status: 404 });
  }
  return NextResponse.json({ certificate: updated, storageMode: "fallback" });
}
