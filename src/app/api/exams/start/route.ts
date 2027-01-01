import { NextResponse, type NextRequest } from "next/server";
import type {
  ExamConfig,
  ExamQuestionAdmin,
  ExamQuestionPublic,
  ExamStartRequest,
  ExamStartResponse,
} from "@/types/certification";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { getAuthUser } from "@/lib/admin-auth";
import {
  defaultExamConfig,
  fallbackStore,
  getCourseTitle,
  shuffleArray,
  toPublicQuestion,
} from "@/lib/exam-fallback";
import { getCourseBySlug, getCourseLessonSlugs } from "@/data/courses";

export const dynamic = "force-dynamic";

function mapDbConfig(row: Record<string, unknown> | null, courseSlug: string): ExamConfig {
  if (!row) return defaultExamConfig(courseSlug);
  return {
    courseSlug: String(row.course_slug ?? courseSlug),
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

function mapDbQuestion(row: Record<string, unknown>): ExamQuestionAdmin {
  const rawOptions = Array.isArray(row.options_json) ? row.options_json : [];
  const options = rawOptions.map((o) => {
    const obj = (o && typeof o === "object" ? o : {}) as Record<string, unknown>;
    return {
      bn: String(obj.bn ?? obj.en ?? ""),
      en: String(obj.en ?? obj.bn ?? ""),
    };
  });

  const diffRaw = String(row.difficulty ?? "Practitioner");
  const difficulty =
    diffRaw === "Apprentice" || diffRaw === "Expert" ? diffRaw : "Practitioner";

  return {
    id: String(row.id),
    courseSlug: String(row.course_slug),
    moduleTag: String(row.module_tag ?? "Core"),
    difficulty,
    question: {
      bn: String(row.question_bn ?? ""),
      en: String(row.question_en ?? ""),
    },
    options,
    correctIndex: Number(row.correct_index ?? 0),
    explanation: {
      bn: String(row.explanation_bn ?? ""),
      en: String(row.explanation_en ?? ""),
    },
    codeLang: typeof row.code_lang === "string" ? row.code_lang : undefined,
    codeSnippet: typeof row.code_snippet === "string" ? row.code_snippet : undefined,
    isActive: Boolean(row.is_active ?? true),
    sourceRef: typeof row.source_ref === "string" ? row.source_ref : undefined,
    createdAt: typeof row.created_at === "string" ? row.created_at : undefined,
  };
}

export async function POST(req: NextRequest) {
  let body: ExamStartRequest;
  try {
    body = (await req.json()) as ExamStartRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const courseSlug = typeof body?.courseSlug === "string" ? body.courseSlug.trim() : "";
  if (!courseSlug) {
    return NextResponse.json({ error: "courseSlug is required." }, { status: 400 });
  }

  const authUser = await getAuthUser(req);
  const isAdmin = authUser?.role === "admin";
  const allowBypass = Boolean(body.demoBypass) || isAdmin;
  const recipientName =
    typeof body.recipientName === "string" && body.recipientName.trim()
      ? body.recipientName.trim().slice(0, 120)
      : authUser?.email?.split("@")[0] ?? "LearnCS Learner";
  const previousSeenIds = Array.isArray(body.previousSeenIds)
    ? body.previousSeenIds.filter((x): x is string => typeof x === "string")
    : [];

  const supabaseAdmin = getSupabaseAdmin();

  // Compute progress percentage from request (or course metadata)
  const course = getCourseBySlug(courseSlug);
  const fallbackTotalLessons = course ? getCourseLessonSlugs(course).length : 0;
  const totalLessonCount =
    typeof body.totalLessonCount === "number" && body.totalLessonCount > 0
      ? body.totalLessonCount
      : fallbackTotalLessons;
  const completedLessonCount =
    typeof body.completedLessonCount === "number" && body.completedLessonCount >= 0
      ? body.completedLessonCount
      : 0;

  // Try Supabase first when configured
  if (supabaseAdmin) {
    try {
      const { data: cfgRow, error: cfgErr } = await supabaseAdmin
        .from("exam_configs")
        .select("*")
        .eq("course_slug", courseSlug)
        .maybeSingle();

      // If table not yet migrated, gracefully fall back to in-memory store
      if (cfgErr && (cfgErr.code === "42P01" || cfgErr.code === "PGRST205")) {
        throw new Error("FALLBACK_TABLE_MISSING");
      }

      const config = mapDbConfig(cfgRow as Record<string, unknown> | null, courseSlug);
      if (!config.isEnabled && !isAdmin) {
        return NextResponse.json(
          { error: "This course exam is currently disabled by the administrator." },
          { status: 403 },
        );
      }

      // Progress gate (>= minCourseProgressPercent) unless bypass/admin
      if (!allowBypass && totalLessonCount > 0 && config.minCourseProgressPercent > 0) {
        let doneCount = completedLessonCount;
        if (authUser && course) {
          const courseSlugs = getCourseLessonSlugs(course);
          const { count } = await supabaseAdmin
            .from("lesson_progress")
            .select("lesson_slug", { count: "exact", head: true })
            .eq("user_id", authUser.id)
            .eq("status", "done")
            .in("lesson_slug", courseSlugs);
          if (typeof count === "number") {
            doneCount = Math.max(doneCount, count);
          }
        }
        const pct = Math.round((doneCount / totalLessonCount) * 100);
        if (pct < config.minCourseProgressPercent) {
          return NextResponse.json(
            {
              error: `Complete at least ${config.minCourseProgressPercent}% of lessons before taking the final exam (current: ${pct}%).`,
              code: "PROGRESS_GATE",
              currentPercent: pct,
              requiredPercent: config.minCourseProgressPercent,
            },
            { status: 403 },
          );
        }
      }

      // Cooldown gate (12h default) for authenticated learners unless bypass/admin
      const seenSet = new Set<string>(previousSeenIds);
      if (authUser) {
        const { data: prevAttempts } = await supabaseAdmin
          .from("exam_attempts")
          .select("question_ids, started_at, status")
          .eq("user_id", authUser.id)
          .eq("course_slug", courseSlug)
          .order("started_at", { ascending: false })
          .limit(20);

        if (prevAttempts && prevAttempts.length > 0) {
          for (const att of prevAttempts) {
            const qIds = Array.isArray(att.question_ids) ? att.question_ids : [];
            for (const qId of qIds) seenSet.add(String(qId));
          }

          if (!allowBypass && config.cooldownHours > 0) {
            const latest = prevAttempts[0];
            if (latest.status !== "in_progress" && typeof latest.started_at === "string") {
              const elapsedMs = Date.now() - new Date(latest.started_at).getTime();
              const cooldownMs = config.cooldownHours * 3600 * 1000;
              if (elapsedMs < cooldownMs) {
                const remainingMins = Math.ceil((cooldownMs - elapsedMs) / 60000);
                return NextResponse.json(
                  {
                    error: `Cooldown active. Please wait ${remainingMins} minutes before retaking this exam.`,
                    code: "COOLDOWN_ACTIVE",
                    retryAfterMinutes: remainingMins,
                  },
                  { status: 429 },
                );
              }
            }
          }
        }
      }

      // Load active questions from server-only table
      const { data: qRows, error: qErr } = await supabaseAdmin
        .from("exam_questions")
        .select("*")
        .eq("course_slug", courseSlug)
        .eq("is_active", true);

      if (qErr) throw new Error("FALLBACK_TABLE_MISSING");

      if (qRows && qRows.length > 0) {
        const pool = qRows.map((r) => mapDbQuestion(r as Record<string, unknown>));
        const targetCount = Math.min(config.questionCount, pool.length);
        const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
        const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id)));
        const selected = [...unseen, ...seen].slice(0, targetCount);

        const optionShuffles: Record<string, number[]> = {};
        const publicQuestions: ExamQuestionPublic[] = [];
        for (const q of selected) {
          const order = shuffleArray(q.options.map((_, idx) => idx));
          optionShuffles[q.id] = order;
          publicQuestions.push(toPublicQuestion(q, order));
        }

        const startedAt = new Date();
        const expiresAt = new Date(
          startedAt.getTime() + config.durationMinutes * 60 * 1000,
        );

        const { data: insertedAttempt, error: insErr } = await supabaseAdmin
          .from("exam_attempts")
          .insert({
            user_id: authUser?.id ?? null,
            recipient_name: recipientName,
            course_slug: courseSlug,
            question_ids: selected.map((q) => q.id),
            option_shuffles: optionShuffles,
            total_questions: selected.length,
            pass_percent: config.passPercent,
            status: "in_progress",
            started_at: startedAt.toISOString(),
            expires_at: expiresAt.toISOString(),
          })
          .select("id")
          .single();

        if (!insErr && insertedAttempt?.id) {
          const response: ExamStartResponse = {
            attemptId: String(insertedAttempt.id),
            courseSlug,
            courseTitle: getCourseTitle(courseSlug),
            durationMinutes: config.durationMinutes,
            passPercent: config.passPercent,
            maxTabSwitches: config.maxTabSwitches,
            startedAt: startedAt.toISOString(),
            expiresAt: expiresAt.toISOString(),
            totalPoolSize: pool.length,
            questionCount: publicQuestions.length,
            questions: publicQuestions,
            storageMode: "supabase",
          };
          return NextResponse.json(response);
        }
      }
    } catch {
      // Fall through to in-memory fallback store gracefully
    }
  }

  // Fallback mode (local dev or empty DB pool)
  const config = fallbackStore.getConfig(courseSlug);
  if (!config.isEnabled && !isAdmin) {
    return NextResponse.json(
      { error: "This course exam is currently disabled." },
      { status: 403 },
    );
  }

  if (!allowBypass && totalLessonCount > 0 && config.minCourseProgressPercent > 0) {
    const pct = Math.round((completedLessonCount / totalLessonCount) * 100);
    if (pct < config.minCourseProgressPercent) {
      return NextResponse.json(
        {
          error: `Complete at least ${config.minCourseProgressPercent}% of lessons before taking the final exam (current: ${pct}%).`,
          code: "PROGRESS_GATE",
          currentPercent: pct,
          requiredPercent: config.minCourseProgressPercent,
        },
        { status: 403 },
      );
    }
  }

  if (!allowBypass && authUser && config.cooldownHours > 0) {
    const last = fallbackStore.getLastAttemptForUser(authUser.id, courseSlug);
    if (last && last.status !== "in_progress") {
      const elapsedMs = Date.now() - new Date(last.startedAt).getTime();
      const cooldownMs = config.cooldownHours * 3600 * 1000;
      if (elapsedMs < cooldownMs) {
        const remainingMins = Math.ceil((cooldownMs - elapsedMs) / 60000);
        return NextResponse.json(
          {
            error: `Cooldown active. Please wait ${remainingMins} minutes before retaking this exam.`,
            code: "COOLDOWN_ACTIVE",
            retryAfterMinutes: remainingMins,
          },
          { status: 429 },
        );
      }
    }
  }

  const started = fallbackStore.startExamAttempt({
    courseSlug,
    userId: authUser?.id ?? null,
    recipientName,
    previousSeenIds,
  });

  if (!started) {
    return NextResponse.json(
      {
        error: `No active exam questions found for course "${courseSlug}". Add questions in /admin first.`,
      },
      { status: 404 },
    );
  }

  const response: ExamStartResponse = {
    attemptId: started.attempt.id,
    courseSlug,
    courseTitle: getCourseTitle(courseSlug),
    durationMinutes: started.config.durationMinutes,
    passPercent: started.config.passPercent,
    maxTabSwitches: started.config.maxTabSwitches,
    startedAt: started.attempt.startedAt,
    expiresAt: started.attempt.expiresAt,
    totalPoolSize: started.totalPoolSize,
    questionCount: started.publicQuestions.length,
    questions: started.publicQuestions,
    storageMode: "fallback",
  };

  return NextResponse.json(response);
}
