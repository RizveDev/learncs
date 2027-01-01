import { NextResponse, type NextRequest } from "next/server";
import type {
  CertificateRecord,
  ExamReviewItem,
  ExamSubmitRequest,
  ExamSubmitResponse,
} from "@/types/certification";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { getAuthUser } from "@/lib/admin-auth";
import {
  fallbackStore,
  generateCertCode,
  getCourseTitle,
} from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: ExamSubmitRequest;
  try {
    body = (await req.json()) as ExamSubmitRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const attemptId = typeof body?.attemptId === "string" ? body.attemptId.trim() : "";
  if (!attemptId) {
    return NextResponse.json({ error: "attemptId is required." }, { status: 400 });
  }

  const answers: Record<string, number> = {};
  if (body.answers && typeof body.answers === "object") {
    for (const [k, v] of Object.entries(body.answers)) {
      if (typeof v === "number" && Number.isInteger(v) && v >= 0) {
        answers[k] = v;
      }
    }
  }

  const tabSwitchCount =
    typeof body.tabSwitchCount === "number" && body.tabSwitchCount >= 0
      ? Math.floor(body.tabSwitchCount)
      : 0;

  const authUser = await getAuthUser(req);
  const supabaseAdmin = getSupabaseAdmin();

  // If this is a Supabase UUID attempt (fallback attempts start with "att-")
  if (supabaseAdmin && !attemptId.startsWith("att-")) {
    try {
      const { data: attempt, error: attErr } = await supabaseAdmin
        .from("exam_attempts")
        .select("*")
        .eq("id", attemptId)
        .maybeSingle();

      if (attErr || !attempt) {
        return NextResponse.json({ error: "Exam attempt not found." }, { status: 404 });
      }

      if (attempt.user_id && authUser && attempt.user_id !== authUser.id && authUser.role !== "admin") {
        return NextResponse.json({ error: "Forbidden." }, { status: 403 });
      }

      const courseSlug = String(attempt.course_slug);
      const questionIds: string[] = Array.isArray(attempt.question_ids)
        ? attempt.question_ids.map(String)
        : [];
      const optionShuffles = (attempt.option_shuffles ?? {}) as Record<string, number[]>;
      const passPercent = Number(attempt.pass_percent ?? 75);

      const { data: cfgRow } = await supabaseAdmin
        .from("exam_configs")
        .select("max_tab_switches")
        .eq("course_slug", courseSlug)
        .maybeSingle();
      const maxTabSwitches = Number(cfgRow?.max_tab_switches ?? 5);

      const { data: qRows } = await supabaseAdmin
        .from("exam_questions")
        .select("*")
        .in("id", questionIds);

      const qMap = new Map<string, Record<string, unknown>>();
      for (const row of qRows ?? []) {
        qMap.set(String(row.id), row as Record<string, unknown>);
      }

      const review: ExamReviewItem[] = [];
      let correctCount = 0;

      for (const qId of questionIds) {
        const row = qMap.get(qId);
        if (!row) continue;

        const rawOptions = Array.isArray(row.options_json) ? row.options_json : [];
        const options = rawOptions.map((o) => {
          const obj = (o && typeof o === "object" ? o : {}) as Record<string, unknown>;
          return {
            bn: String(obj.bn ?? obj.en ?? ""),
            en: String(obj.en ?? obj.bn ?? ""),
          };
        });

        const shuffleOrder = optionShuffles[qId] ?? options.map((_, idx) => idx);
        const shownSelected = typeof answers[qId] === "number" ? answers[qId] : null;
        const originalSelected =
          shownSelected !== null && shownSelected >= 0 && shownSelected < shuffleOrder.length
            ? shuffleOrder[shownSelected]
            : null;
        const correctIndex = Number(row.correct_index ?? 0);
        const isCorrect = originalSelected === correctIndex;
        if (isCorrect) correctCount++;

        const diffRaw = String(row.difficulty ?? "Practitioner");
        const difficulty =
          diffRaw === "Apprentice" || diffRaw === "Expert" ? diffRaw : "Practitioner";

        review.push({
          questionId: qId,
          question: {
            bn: String(row.question_bn ?? ""),
            en: String(row.question_en ?? ""),
          },
          options,
          selectedIndex: originalSelected,
          correctIndex,
          isCorrect,
          explanation: {
            bn: String(row.explanation_bn ?? ""),
            en: String(row.explanation_en ?? ""),
          },
          difficulty,
          moduleTag: String(row.module_tag ?? "Core"),
        });
      }

      const totalQuestions = review.length || questionIds.length || 1;
      const scorePercent = Math.round((correctCount / totalQuestions) * 100);
      const flagged = tabSwitchCount > maxTabSwitches;
      const passed = scorePercent >= passPercent && !flagged;
      const submittedAt = new Date().toISOString();
      const recipientName =
        (typeof body.recipientName === "string" && body.recipientName.trim()) ||
        String(attempt.recipient_name ?? "LearnCS Learner");

      await supabaseAdmin
        .from("exam_attempts")
        .update({
          answers_json: answers,
          score_percent: scorePercent,
          correct_count: correctCount,
          total_questions: totalQuestions,
          passed,
          tab_switch_count: tabSwitchCount,
          status: flagged ? "flagged" : "submitted",
          submitted_at: submittedAt,
          recipient_name: recipientName,
        })
        .eq("id", attemptId);

      let certificate: CertificateRecord | undefined;
      if (passed) {
        const certCode = generateCertCode();
        const { data: certRow } = await supabaseAdmin
          .from("certificates")
          .insert({
            cert_code: certCode,
            user_id: attempt.user_id ?? authUser?.id ?? null,
            recipient_name: recipientName,
            recipient_email: authUser?.email ?? null,
            course_slug: courseSlug,
            tier: "free_exam",
            exam_attempt_id: attemptId,
            score_percent: scorePercent,
            status: "active",
            issued_at: submittedAt,
          })
          .select("*")
          .single();

        if (certRow) {
          certificate = {
            id: String(certRow.id),
            certCode: String(certRow.cert_code),
            recipientName: String(certRow.recipient_name),
            recipientEmail: certRow.recipient_email ? String(certRow.recipient_email) : null,
            userId: certRow.user_id ? String(certRow.user_id) : null,
            courseSlug,
            courseTitle: getCourseTitle(courseSlug),
            tier: "free_exam",
            examAttemptId: attemptId,
            scorePercent,
            status: "active",
            issuedAt: String(certRow.issued_at ?? submittedAt),
          };
        }
      }

      const response: ExamSubmitResponse = {
        attemptId,
        courseSlug,
        scorePercent,
        correctCount,
        totalQuestions,
        passPercent,
        passed,
        tabSwitchCount,
        flagged,
        submittedAt,
        certificate,
        review,
      };
      return NextResponse.json(response);
    } catch {
      return NextResponse.json(
        { error: "Failed to grade exam attempt." },
        { status: 500 },
      );
    }
  }

  // Fallback grading
  const result = fallbackStore.submitExamAttempt({
    attemptId,
    answers,
    tabSwitchCount,
    recipientName: body.recipientName,
    userEmail: authUser?.email ?? null,
  });

  if (!result) {
    return NextResponse.json(
      { error: "Exam attempt not found or expired." },
      { status: 404 },
    );
  }

  return NextResponse.json(result);
}
