import { NextResponse, type NextRequest } from "next/server";
import type { ExamDifficulty, ExamQuestionAdmin } from "@/types/certification";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { fallbackStore } from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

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
  const difficulty: ExamDifficulty =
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

function normalizeIncomingQuestion(
  raw: Record<string, unknown>,
  defaultCourseSlug?: string,
): Omit<ExamQuestionAdmin, "id" | "createdAt"> | null {
  const courseSlug = String(raw.courseSlug ?? raw.course_slug ?? defaultCourseSlug ?? "").trim();
  if (!courseSlug) return null;

  const qObj =
    raw.question && typeof raw.question === "object"
      ? (raw.question as Record<string, unknown>)
      : null;
  const questionBn = String(qObj?.bn ?? raw.questionBn ?? raw.question_bn ?? raw.questionEn ?? raw.question_en ?? "").trim();
  const questionEn = String(qObj?.en ?? raw.questionEn ?? raw.question_en ?? questionBn).trim();
  if (!questionEn && !questionBn) return null;

  const rawOptions = Array.isArray(raw.options)
    ? raw.options
    : Array.isArray(raw.options_json)
      ? raw.options_json
      : [];
  const options = rawOptions
    .map((o) => {
      if (typeof o === "string") return { bn: o.trim(), en: o.trim() };
      if (o && typeof o === "object") {
        const obj = o as Record<string, unknown>;
        const bn = String(obj.bn ?? obj.en ?? "").trim();
        const en = String(obj.en ?? obj.bn ?? "").trim();
        return { bn, en };
      }
      return { bn: "", en: "" };
    })
    .filter((o) => o.bn || o.en);

  if (options.length < 2) return null;

  const correctIndexRaw = Number(raw.correctIndex ?? raw.correct_index ?? 0);
  const correctIndex =
    Number.isInteger(correctIndexRaw) && correctIndexRaw >= 0 && correctIndexRaw < options.length
      ? correctIndexRaw
      : 0;

  const expObj =
    raw.explanation && typeof raw.explanation === "object"
      ? (raw.explanation as Record<string, unknown>)
      : null;
  const explanationBn = String(expObj?.bn ?? raw.explanationBn ?? raw.explanation_bn ?? "").trim();
  const explanationEn = String(expObj?.en ?? raw.explanationEn ?? raw.explanation_en ?? explanationBn).trim();

  const diffRaw = String(raw.difficulty ?? "Practitioner");
  const difficulty: ExamDifficulty =
    diffRaw === "Apprentice" || diffRaw === "Expert" ? diffRaw : "Practitioner";

  return {
    courseSlug,
    moduleTag: String(raw.moduleTag ?? raw.module_tag ?? "Core").trim() || "Core",
    difficulty,
    question: { bn: questionBn || questionEn, en: questionEn || questionBn },
    options,
    correctIndex,
    explanation: { bn: explanationBn || explanationEn, en: explanationEn || explanationBn },
    codeLang: typeof raw.codeLang === "string" ? raw.codeLang : typeof raw.code_lang === "string" ? raw.code_lang : undefined,
    codeSnippet: typeof raw.codeSnippet === "string" ? raw.codeSnippet : typeof raw.code_snippet === "string" ? raw.code_snippet : undefined,
    isActive: raw.isActive === undefined ? true : Boolean(raw.isActive),
    sourceRef: typeof raw.sourceRef === "string" ? raw.sourceRef : undefined,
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
  const search = req.nextUrl.searchParams.get("search")?.trim() || undefined;
  const limitParam = Number(req.nextUrl.searchParams.get("limit") ?? 250);
  const limit = Number.isFinite(limitParam) ? Math.max(1, Math.min(1000, limitParam)) : 250;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data: countRows, error: countErr } = await supabaseAdmin
        .from("exam_questions")
        .select("course_slug, is_active");

      if (!countErr && countRows) {
        const courseCounts: Record<string, number> = {};
        for (const r of countRows) {
          if (r.is_active) {
            const slug = String(r.course_slug);
            courseCounts[slug] = (courseCounts[slug] ?? 0) + 1;
          }
        }

        let query = supabaseAdmin
          .from("exam_questions")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(limit);

        if (courseSlug && courseSlug !== "all") {
          query = query.eq("course_slug", courseSlug);
        }

        const { data: rows, error } = await query;
        if (!error && rows) {
          let mapped = rows.map((r) => mapDbQuestion(r as Record<string, unknown>));
          if (search) {
            const needle = search.toLowerCase();
            mapped = mapped.filter(
              (q) =>
                q.question.en.toLowerCase().includes(needle) ||
                q.question.bn.toLowerCase().includes(needle) ||
                q.moduleTag.toLowerCase().includes(needle),
            );
          }
          return NextResponse.json({
            questions: mapped,
            total: mapped.length,
            courseCounts,
            storageMode: "supabase",
          });
        }
      }
    } catch {
      // Fall back below
    }
  }

  const { questions, courseCounts } = fallbackStore.listQuestions({ courseSlug, search });
  return NextResponse.json({
    questions: questions.slice(0, limit),
    total: questions.length,
    courseCounts,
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

  const defaultCourseSlug =
    typeof body.courseSlug === "string" ? body.courseSlug.trim() : undefined;
  const rawList: Record<string, unknown>[] = Array.isArray(body.questions)
    ? body.questions.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object"))
    : body.question && typeof body.question === "object"
      ? [body.question as Record<string, unknown>]
      : [body];

  const normalized = rawList
    .map((item) => normalizeIncomingQuestion(item, defaultCourseSlug))
    .filter((x): x is Omit<ExamQuestionAdmin, "id" | "createdAt"> => x !== null);

  if (normalized.length === 0) {
    return NextResponse.json(
      { error: "No valid questions found. Each question requires courseSlug, question text, and at least 2 options." },
      { status: 400 },
    );
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const payload = normalized.map((q) => ({
        course_slug: q.courseSlug,
        module_tag: q.moduleTag,
        difficulty: q.difficulty,
        question_bn: q.question.bn,
        question_en: q.question.en,
        options_json: q.options,
        correct_index: q.correctIndex,
        explanation_bn: q.explanation.bn,
        explanation_en: q.explanation.en,
        code_lang: q.codeLang ?? null,
        code_snippet: q.codeSnippet ?? null,
        is_active: q.isActive,
        source_ref: q.sourceRef ?? null,
      }));

      const { data, error } = await supabaseAdmin
        .from("exam_questions")
        .insert(payload)
        .select("*");

      if (!error && data) {
        const mapped = data.map((r) => mapDbQuestion(r as Record<string, unknown>));
        return NextResponse.json(
          { inserted: mapped.length, questions: mapped, storageMode: "supabase" },
          { status: 201 },
        );
      }
    } catch {
      // Fall back below
    }
  }

  const created = fallbackStore.addQuestions(normalized);
  return NextResponse.json(
    { inserted: created.length, questions: created, storageMode: "fallback" },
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
  if (!id) {
    return NextResponse.json({ error: "Question id is required." }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("q-") && !id.startsWith("ex-")) {
    try {
      const patch: Record<string, unknown> = {};
      if (typeof body.courseSlug === "string") patch.course_slug = body.courseSlug.trim();
      if (typeof body.moduleTag === "string") patch.module_tag = body.moduleTag.trim();
      if (typeof body.difficulty === "string") patch.difficulty = body.difficulty;
      if (body.question && typeof body.question === "object") {
        const q = body.question as Record<string, unknown>;
        if (typeof q.bn === "string") patch.question_bn = q.bn;
        if (typeof q.en === "string") patch.question_en = q.en;
      }
      if (Array.isArray(body.options)) patch.options_json = body.options;
      if (typeof body.correctIndex === "number") patch.correct_index = body.correctIndex;
      if (body.explanation && typeof body.explanation === "object") {
        const exp = body.explanation as Record<string, unknown>;
        if (typeof exp.bn === "string") patch.explanation_bn = exp.bn;
        if (typeof exp.en === "string") patch.explanation_en = exp.en;
      }
      if (typeof body.isActive === "boolean") patch.is_active = body.isActive;

      const { data, error } = await supabaseAdmin
        .from("exam_questions")
        .update(patch)
        .eq("id", id)
        .select("*")
        .maybeSingle();

      if (!error && data) {
        return NextResponse.json({
          question: mapDbQuestion(data as Record<string, unknown>),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  const updated = fallbackStore.updateQuestion(id, body as Partial<ExamQuestionAdmin>);
  if (!updated) {
    return NextResponse.json({ error: "Question not found." }, { status: 404 });
  }
  return NextResponse.json({ question: updated, storageMode: "fallback" });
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
    return NextResponse.json({ error: "Question id is required." }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("q-") && !id.startsWith("ex-")) {
    try {
      const { error } = await supabaseAdmin.from("exam_questions").delete().eq("id", id);
      if (!error) {
        return NextResponse.json({ deleted: true, id, storageMode: "supabase" });
      }
    } catch {
      // Fall back below
    }
  }

  const deleted = fallbackStore.deleteQuestion(id);
  if (!deleted) {
    return NextResponse.json({ error: "Question not found." }, { status: 404 });
  }
  return NextResponse.json({ deleted: true, id, storageMode: "fallback" });
}
