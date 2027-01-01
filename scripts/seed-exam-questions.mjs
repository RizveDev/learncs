#!/usr/bin/env node
/**
 * LearnCS Exam Question Bank Seeder
 *
 * Collects:
 *   1. All lesson quizzes from ALL_LESSONS mapped to their live courses
 *   2. All scenario exercises from EXERCISES mapped to their live courses
 *   3. All FLAGSHIP_EXTRA_QUESTIONS (ensuring Top 5 flagship courses each have 200+ unique questions)
 *
 * Outputs:
 *   - supabase/seed_exam_questions.sql (idempotent INSERT ... ON CONFLICT (source_ref) DO NOTHING)
 *   - Optional `--push`: upserts directly into Supabase REST `public.exam_questions`
 *     when NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const require = createRequire(import.meta.url);
const { loadModule } = require(path.join(ROOT, "scripts", "lib", "ts-runtime.cjs"));

const FLAGSHIP_SLUGS = [
  "csharp-dotnet",
  "c",
  "rust",
  "system-design",
  "dsa-problem-solving",
];

const VALID_DIFFICULTIES = new Set(["Apprentice", "Practitioner", "Expert"]);

function normalizeDifficulty(raw, fallback = "Practitioner") {
  if (typeof raw === "string" && VALID_DIFFICULTIES.has(raw)) return raw;
  return fallback;
}

function inferLessonDifficulty(moduleOrder, totalModules) {
  if (totalModules <= 1) return "Practitioner";
  const ratio = moduleOrder / totalModules;
  if (ratio <= 0.34) return "Apprentice";
  if (ratio <= 0.72) return "Practitioner";
  return "Expert";
}

function normalizeTextKey(text) {
  return String(text ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function sqlString(value) {
  if (value === null || value === undefined) return "NULL";
  return "'" + String(value).replace(/'/g, "''") + "'";
}

function sqlJsonb(value) {
  return sqlString(JSON.stringify(value)) + "::jsonb";
}

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function collectQuestions() {
  const { COURSES } = loadModule(ROOT, "src/data/courses.ts");
  const { ALL_LESSONS } = loadModule(ROOT, "src/data/lessons/index.ts");
  const { EXERCISES } = loadModule(ROOT, "src/data/exercises.ts");
  const { FLAGSHIP_EXTRA_QUESTIONS } = loadModule(
    ROOT,
    "src/data/exams/flagshipExtraQuestions.ts",
  );

  const lessonBySlug = new Map(ALL_LESSONS.map((l) => [l.slug, l]));
  const exercisesByLesson = new Map();
  for (const ex of EXERCISES) {
    const list = exercisesByLesson.get(ex.lessonSlug) ?? [];
    list.push(ex);
    exercisesByLesson.set(ex.lessonSlug, list);
  }

  const flagshipByCourse = new Map();
  for (const fq of FLAGSHIP_EXTRA_QUESTIONS) {
    const list = flagshipByCourse.get(fq.courseSlug) ?? [];
    list.push(fq);
    flagshipByCourse.set(fq.courseSlug, list);
  }

  const allRows = [];
  const globalSourceRefs = new Set();
  const perCourseStats = [];

  for (const course of COURSES) {
    const modules = course.modules ?? [];
    const lessonMetaMap = new Map();
    const totalModules = modules.length;

    for (const mod of modules) {
      const modTag = mod.title?.en || mod.badge || "Core";
      const inferredDiff = inferLessonDifficulty(mod.order ?? 1, totalModules);
      for (const slug of mod.lessonSlugs ?? []) {
        if (!lessonMetaMap.has(slug)) {
          lessonMetaMap.set(slug, { modTag, inferredDiff });
        }
      }
    }

    let liveLessonCount = 0;
    for (const slug of lessonMetaMap.keys()) {
      if (lessonBySlug.has(slug)) liveLessonCount++;
    }
    if (liveLessonCount === 0) continue;

    const seenInCourse = new Set();
    let quizAdded = 0;
    let exAdded = 0;
    let extraAdded = 0;

    const pushRow = (row, bucket) => {
      const enKey = normalizeTextKey(row.question_en);
      if (!enKey || seenInCourse.has(enKey)) return false;
      if (globalSourceRefs.has(row.source_ref)) return false;

      if (!Array.isArray(row.options_json) || row.options_json.length < 2) {
        throw new Error(`Invalid options for ${row.source_ref}`);
      }
      if (
        typeof row.correct_index !== "number" ||
        row.correct_index < 0 ||
        row.correct_index >= row.options_json.length
      ) {
        throw new Error(
          `Out-of-bounds correct_index (${row.correct_index}) for ${row.source_ref}`,
        );
      }

      seenInCourse.add(enKey);
      globalSourceRefs.add(row.source_ref);
      allRows.push(row);
      if (bucket === "quiz") quizAdded++;
      else if (bucket === "exercise") exAdded++;
      else extraAdded++;
      return true;
    };

    // 1. Lesson quizzes + Exercises
    for (const [slug, meta] of lessonMetaMap.entries()) {
      const lesson = lessonBySlug.get(slug);
      if (lesson && Array.isArray(lesson.quiz)) {
        for (let idx = 0; idx < lesson.quiz.length; idx++) {
          const q = lesson.quiz[idx];
          const qId = q.id || `q${idx + 1}`;
          pushRow(
            {
              course_slug: course.slug,
              module_tag: meta.modTag,
              difficulty: normalizeDifficulty(q.difficulty, meta.inferredDiff),
              question_bn: String(q.question?.bn ?? q.question?.en ?? "").trim(),
              question_en: String(q.question?.en ?? q.question?.bn ?? "").trim(),
              options_json: (q.options ?? []).map((o) => ({
                bn: String(o?.bn ?? o?.en ?? "").trim(),
                en: String(o?.en ?? o?.bn ?? "").trim(),
              })),
              correct_index: q.correctIndex,
              explanation_bn: String(
                q.explanation?.bn ?? q.explanation?.en ?? "",
              ).trim(),
              explanation_en: String(
                q.explanation?.en ?? q.explanation?.bn ?? "",
              ).trim(),
              code_lang: q.codeLang ?? null,
              code_snippet: q.codeSnippet ?? null,
              is_active: true,
              source_ref: `${course.slug}::quiz::${slug}::${qId}`,
            },
            "quiz",
          );
        }
      }

      const lessonExercises = exercisesByLesson.get(slug) ?? [];
      for (const ex of lessonExercises) {
        const titleBn = String(ex.title?.bn ?? "").trim();
        const scenBn = String(ex.scenario?.bn ?? "").trim();
        const titleEn = String(ex.title?.en ?? "").trim();
        const scenEn = String(ex.scenario?.en ?? "").trim();

        const questionBn =
          titleBn && scenBn && !scenBn.startsWith(titleBn)
            ? `${titleBn}: ${scenBn}`
            : scenBn || titleBn;
        const questionEn =
          titleEn && scenEn && !scenEn.startsWith(titleEn)
            ? `${titleEn}: ${scenEn}`
            : scenEn || titleEn;

        pushRow(
          {
            course_slug: course.slug,
            module_tag: ex.category || meta.modTag,
            difficulty: normalizeDifficulty(ex.tier, meta.inferredDiff),
            question_bn: questionBn,
            question_en: questionEn,
            options_json: (ex.options ?? []).map((o) => ({
              bn: String(o?.bn ?? o?.en ?? "").trim(),
              en: String(o?.en ?? o?.bn ?? "").trim(),
            })),
            correct_index: ex.correctIndex,
            explanation_bn: String(
              ex.explanation?.bn ?? ex.explanation?.en ?? "",
            ).trim(),
            explanation_en: String(
              ex.explanation?.en ?? ex.explanation?.bn ?? "",
            ).trim(),
            code_lang: ex.codeLang ?? null,
            code_snippet: ex.codeSnippet ?? null,
            is_active: true,
            source_ref: `${course.slug}::exercise::${ex.id}`,
          },
          "exercise",
        );
      }
    }

    // 2. Flagship extra scenario questions
    for (const fq of flagshipByCourse.get(course.slug) ?? []) {
      pushRow(
        {
          course_slug: course.slug,
          module_tag: fq.moduleTag || "Flagship Scenarios",
          difficulty: normalizeDifficulty(fq.difficulty, "Practitioner"),
          question_bn: String(fq.question?.bn ?? "").trim(),
          question_en: String(fq.question?.en ?? "").trim(),
          options_json: (fq.options ?? []).map((o) => ({
            bn: String(o?.bn ?? "").trim(),
            en: String(o?.en ?? "").trim(),
          })),
          correct_index: fq.correctIndex,
          explanation_bn: String(fq.explanation?.bn ?? "").trim(),
          explanation_en: String(fq.explanation?.en ?? "").trim(),
          code_lang: null,
          code_snippet: null,
          is_active: true,
          source_ref: `${course.slug}::flagship::${fq.id}`,
        },
        "extra",
      );
    }

    perCourseStats.push({
      courseSlug: course.slug,
      lessons: liveLessonCount,
      quizzes: quizAdded,
      exercises: exAdded,
      flagshipExtra: extraAdded,
      total: quizAdded + exAdded + extraAdded,
      flagship: FLAGSHIP_SLUGS.includes(course.slug) ? "YES" : "",
    });
  }

  return { allRows, perCourseStats };
}

function buildSql(allRows, perCourseStats) {
  const lines = [];
  lines.push("-- LearnCS Exam Question Bank Seed (Auto-generated by scripts/seed-exam-questions.mjs)");
  lines.push(`-- Total unique questions: ${allRows.length} across ${perCourseStats.length} live courses`);
  lines.push("-- Idempotent: safe to re-run in Supabase SQL Editor");
  lines.push("");
  lines.push("BEGIN;");
  lines.push("");

  // Seed default exam_configs for all live courses
  lines.push("-- 1. Default exam_configs for all live courses");
  lines.push(
    "INSERT INTO public.exam_configs (course_slug, is_enabled, question_count, pass_percent, duration_minutes, min_course_progress_percent, cooldown_hours, max_tab_switches)",
  );
  lines.push("VALUES");
  const configValues = perCourseStats.map((s) => {
    const qCount = Math.min(35, Math.max(5, s.total));
    return `  (${sqlString(s.courseSlug)}, true, ${qCount}, 75, ${qCount}, 80, 12, 5)`;
  });
  lines.push(configValues.join(",\n"));
  lines.push("ON CONFLICT (course_slug) DO NOTHING;");
  lines.push("");

  // Seed exam_questions in batches of 50
  lines.push("-- 2. Exam questions (quizzes + exercises + flagship extra scenarios)");
  const BATCH_SIZE = 50;
  for (let i = 0; i < allRows.length; i += BATCH_SIZE) {
    const batch = allRows.slice(i, i + BATCH_SIZE);
    lines.push(
      "INSERT INTO public.exam_questions (course_slug, module_tag, difficulty, question_bn, question_en, options_json, correct_index, explanation_bn, explanation_en, code_lang, code_snippet, is_active, source_ref)",
    );
    lines.push("VALUES");
    const vals = batch.map(
      (r) =>
        `  (${sqlString(r.course_slug)}, ${sqlString(r.module_tag)}, ${sqlString(r.difficulty)}, ${sqlString(r.question_bn)}, ${sqlString(r.question_en)}, ${sqlJsonb(r.options_json)}, ${r.correct_index}, ${sqlString(r.explanation_bn)}, ${sqlString(r.explanation_en)}, ${sqlString(r.code_lang)}, ${sqlString(r.code_snippet)}, ${r.is_active ? "true" : "false"}, ${sqlString(r.source_ref)})`,
    );
    lines.push(vals.join(",\n"));
    lines.push("ON CONFLICT (source_ref) DO NOTHING;");
    lines.push("");
  }

  lines.push("COMMIT;");
  lines.push("");
  return lines.join("\n");
}

async function pushToSupabase(allRows, perCourseStats) {
  loadEnvLocal();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    console.warn(
      "[--push] Skipping Supabase push: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not set.",
    );
    return;
  }

  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    "Content-Type": "application/json",
    Prefer: "resolution=ignore-duplicates,return=minimal",
  };

  // Upsert exam_configs
  const configRows = perCourseStats.map((s) => {
    const qCount = Math.min(35, Math.max(5, s.total));
    return {
      course_slug: s.courseSlug,
      is_enabled: true,
      question_count: qCount,
      pass_percent: 75,
      duration_minutes: qCount,
      min_course_progress_percent: 80,
      cooldown_hours: 12,
      max_tab_switches: 5,
    };
  });

  const cfgRes = await fetch(
    `${url.replace(/\/+$/, "")}/rest/v1/exam_configs?on_conflict=course_slug`,
    {
      method: "POST",
      headers,
      body: JSON.stringify(configRows),
    },
  );
  if (!cfgRes.ok) {
    throw new Error(
      `Failed to upsert exam_configs (${cfgRes.status}): ${await cfgRes.text()}`,
    );
  }

  // Upsert exam_questions in chunks of 100
  const CHUNK_SIZE = 100;
  let pushed = 0;
  for (let i = 0; i < allRows.length; i += CHUNK_SIZE) {
    const chunk = allRows.slice(i, i + CHUNK_SIZE);
    const res = await fetch(
      `${url.replace(/\/+$/, "")}/rest/v1/exam_questions?on_conflict=source_ref`,
      {
        method: "POST",
        headers,
        body: JSON.stringify(chunk),
      },
    );
    if (!res.ok) {
      throw new Error(
        `Failed to upsert exam_questions batch ${i}..${i + chunk.length} (${res.status}): ${await res.text()}`,
      );
    }
    pushed += chunk.length;
  }

  console.log(
    `[--push] Successfully upserted ${pushed} questions and ${configRows.length} exam_configs into Supabase.`,
  );
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const { allRows, perCourseStats } = collectQuestions();

  console.log("\n=== LearnCS Exam Question Bank Summary ===");
  console.table(perCourseStats);
  console.log(
    `Total live courses seeded: ${perCourseStats.length} | Total unique questions: ${allRows.length}`,
  );

  // Verify Top 5 flagship courses each have >= 200 unique questions
  const failures = [];
  for (const slug of FLAGSHIP_SLUGS) {
    const stat = perCourseStats.find((s) => s.courseSlug === slug);
    if (!stat || stat.total < 200) {
      failures.push(`${slug}: ${stat ? stat.total : 0} (< 200)`);
    }
  }
  if (failures.length > 0) {
    console.error("FLAGSHIP MINIMUM CHECK FAILED:", failures.join(", "));
    process.exit(1);
  }
  console.log("Flagship 200+ check: PASSED for all 5 flagship courses!");

  const sql = buildSql(allRows, perCourseStats);
  const outPath = path.join(ROOT, "supabase", "seed_exam_questions.sql");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, sql, "utf8");
  console.log(
    `Wrote ${outPath} (${(Buffer.byteLength(sql, "utf8") / 1024).toFixed(1)} KB)`,
  );

  if (args.has("--push")) {
    await pushToSupabase(allRows, perCourseStats);
  }
}

main().catch((err) => {
  console.error("Seeder error:", err);
  process.exit(1);
});
