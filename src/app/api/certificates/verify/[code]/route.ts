import { NextResponse, type NextRequest } from "next/server";
import type { CertificateRecord } from "@/types/certification";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { fallbackStore, getCourseTitle } from "@/lib/exam-fallback";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

function toOpenBadgesV3(cert: CertificateRecord) {
  const verifyUrl = `${SITE_URL}/verify/${encodeURIComponent(cert.certCode)}`;
  const isGold = cert.tier === "paid_live_interview";
  return {
    "@context": [
      "https://www.w3.org/ns/credentials/v2",
      "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json",
    ],
    id: verifyUrl,
    type: ["VerifiableCredential", "OpenBadgeCredential"],
    issuer: {
      id: SITE_URL,
      type: ["Profile"],
      name: SITE_NAME,
      url: SITE_URL,
    },
    validFrom: cert.issuedAt,
    name: `${cert.courseTitle.en} — ${
      isGold ? "Pro Gold Live-Interview Certificate" : "Verified Online Exam Certificate"
    }`,
    credentialSubject: {
      type: ["AchievementSubject"],
      name: cert.recipientName,
      achievement: {
        id: `${SITE_URL}/courses/${cert.courseSlug}`,
        type: ["Achievement"],
        achievementType: isGold ? "Certificate" : "Badge",
        name: cert.courseTitle.en,
        description: isGold
          ? `Passed the LearnCS ${cert.courseTitle.en} timed online exam and live proctored Zoom technical interview (${cert.scorePercent}%).`
          : `Passed the LearnCS ${cert.courseTitle.en} randomized timed online exam with ${cert.scorePercent}%.`,
        criteria: {
          narrative: isGold
            ? "Completed >=80% curriculum, passed randomized timed exam, and defended engineering concepts in a live Zoom technical interview."
            : "Completed >=80% curriculum and passed randomized timed MCQ examination (>=75%).",
        },
      },
      result: [
        {
          type: ["Result"],
          value: `${cert.scorePercent}%`,
          status: cert.status === "active" ? "Completed" : "Revoked",
        },
      ],
    },
    learncsMetadata: {
      certCode: cert.certCode,
      tier: cert.tier,
      status: cert.status,
      interviewerName: cert.interviewerName ?? null,
      zoomVerifiedAt: cert.zoomVerifiedAt ?? null,
    },
  };
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  const normalizedCode = (code ?? "").trim().toUpperCase();
  if (!normalizedCode) {
    return NextResponse.json({ error: "Certificate code is required." }, { status: 400 });
  }

  const format = req.nextUrl.searchParams.get("format");
  let certificate: CertificateRecord | null = null;
  const supabaseAdmin = getSupabaseAdmin();

  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("certificates")
        .select("*")
        .eq("cert_code", normalizedCode)
        .maybeSingle();

      if (!error && data) {
        const courseSlug = String(data.course_slug);
        certificate = {
          id: String(data.id),
          certCode: String(data.cert_code),
          recipientName: String(data.recipient_name),
          recipientEmail: data.recipient_email ? String(data.recipient_email) : null,
          userId: data.user_id ? String(data.user_id) : null,
          courseSlug,
          courseTitle: getCourseTitle(courseSlug),
          tier: data.tier === "paid_live_interview" ? "paid_live_interview" : "free_exam",
          examAttemptId: data.exam_attempt_id ? String(data.exam_attempt_id) : null,
          scorePercent: Number(data.score_percent ?? 0),
          interviewerName: data.interviewer_name ? String(data.interviewer_name) : null,
          interviewNotes: data.interview_notes ? String(data.interview_notes) : null,
          zoomVerifiedAt: data.zoom_verified_at ? String(data.zoom_verified_at) : null,
          status: data.status === "revoked" ? "revoked" : "active",
          revokeReason: data.revoke_reason ? String(data.revoke_reason) : null,
          issuedAt: String(data.issued_at),
        };
      }
    } catch {
      // Fall back to in-memory store
    }
  }

  if (!certificate) {
    certificate = fallbackStore.getCertificateByCode(normalizedCode);
  }

  if (!certificate) {
    return NextResponse.json(
      { error: "Certificate not found.", certCode: normalizedCode },
      { status: 404 },
    );
  }

  if (format === "obv3") {
    return NextResponse.json(toOpenBadgesV3(certificate), {
      headers: {
        "Content-Type": "application/ld+json; charset=utf-8",
      },
    });
  }

  return NextResponse.json({ certificate });
}
