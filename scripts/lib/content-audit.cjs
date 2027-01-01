// Shared content-integrity audit used by `npm run audit:content` and tests.
// Validates cross-references, bilingual fields, quiz keys, stage metadata,
// visualizer registry parity, and executes every JS reference solution in a VM.

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { loadModule } = require("./ts-runtime.cjs");

function duplicates(values) {
  const seen = new Set();
  const dupes = new Set();
  for (const value of values) {
    if (seen.has(value)) dupes.add(value);
    seen.add(value);
  }
  return [...dupes];
}

function isNonEmptyBi(value) {
  return Boolean(value && typeof value.bn === "string" && value.bn.trim() && typeof value.en === "string" && value.en.trim());
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a === "number" && typeof b === "number" && Number.isNaN(a) && Number.isNaN(b)) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
  const aIsArray = Array.isArray(a);
  const bIsArray = Array.isArray(b);
  if (aIsArray !== bIsArray) return false;
  if (aIsArray) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index]));
  }
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;
  return aKeys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && deepEqual(a[key], b[key]));
}

function runAudit(options = {}) {
  const root = path.resolve(options.root ?? process.cwd());
  const runSolutions = options.runSolutions !== false;
  const load = (rel) => loadModule(root, rel);

  const { ALL_LESSONS, getLessonBySlug } = load("src/data/lessons/index.ts");
  const { ALL_PROBLEMS } = load("src/data/problems/index.ts");
  const { DSA_PATTERNS, PLANNED_PROBLEMS } = load("src/data/problems/patterns.ts");
  const {
    COURSES,
    COURSE_GROUPS,
    getCourseLessonSlugs,
  } = load("src/data/courses.ts");
  const { EXERCISES } = load("src/data/exercises.ts");
  const { PORTFOLIO_PROJECTS } = load("src/data/projects.ts");
  const { ROLES } = load("src/data/roles.ts");
  const { WAR_ROOM_SCENARIOS } = load("src/data/warRoom.ts");
  const { ADR_LABS } = load("src/data/adrLabs.ts");
  const { STAGES } = load("src/data/curriculum.ts");
  const { TOPIC_CATEGORIES } = load("src/data/topics.ts");

  const issues = [];
  const addIssue = (message) => issues.push(message);

  const registries = [
    ["lesson slugs", ALL_LESSONS.map((l) => l.slug)],
    ["problem slugs", ALL_PROBLEMS.map((p) => p.slug)],
    ["problem numbers", ALL_PROBLEMS.map((p) => p.number)],
    ["pattern ids", DSA_PATTERNS.map((p) => p.id)],
    ["planned problem ids", PLANNED_PROBLEMS.map((p) => p.id)],
    ["exercise ids", EXERCISES.map((e) => e.id)],
    ["project slugs", PORTFOLIO_PROJECTS.map((p) => p.slug)],
    ["course slugs", COURSES.map((c) => c.slug)],
    ["course group ids", COURSE_GROUPS.map((g) => g.id)],
    ["role slugs", ROLES.map((r) => r.slug)],
    ["war room slugs", WAR_ROOM_SCENARIOS.map((w) => w.slug)],
    ["adr slugs", ADR_LABS.map((a) => a.slug)],
    ["stage ids", STAGES.map((s) => s.id)],
    ["topic ids", TOPIC_CATEGORIES.map((t) => t.id)],
  ];
  for (const [name, values] of registries) {
    const dupes = duplicates(values);
    if (dupes.length) addIssue(`Duplicate ${name}: ${dupes.join(", ")}`);
  }

  const lessonSlugs = new Set(ALL_LESSONS.map((l) => l.slug));
  const problemSlugs = new Set(ALL_PROBLEMS.map((p) => p.slug));
  const projectSlugs = new Set(PORTFOLIO_PROJECTS.map((p) => p.slug));
  const roleSlugs = new Set(ROLES.map((r) => r.slug));
  const patternIds = new Set(DSA_PATTERNS.map((p) => p.id));
  const stageIds = new Set(STAGES.map((s) => s.id));

  // ---- Visualizer registry parity ----
  const registrySource = fs.readFileSync(
    path.join(root, "src/components/visualizers/VisualizerRegistry.tsx"),
    "utf8"
  );
  const registryObject =
    registrySource.match(/const VISUALIZERS[^=]*=\s*\{([\s\S]*?)\n\};/)?.[1] ?? "";
  const registryIds = new Set([
    ...registrySource.matchAll(/case "([^"]+)":/g),
  ].map((m) => m[1]));
  for (const match of registryObject.matchAll(
    /^\s{2}(?:"([^"]+)"|([A-Za-z0-9_]+)):\s*(?:lazyVisualizer|\()/gm
  )) {
    registryIds.add(match[1] ?? match[2]);
  }
  const typeSource = fs.readFileSync(path.join(root, "src/types/content.ts"), "utf8");
  const typeBlock = typeSource.match(/export type VisualizerId =([\s\S]*?);/)?.[1] ?? "";
  const typeVisualizerIds = new Set([...typeBlock.matchAll(/"([^"]+)"/g)].map((m) => m[1]));
  const usedVisualizerIds = new Set(ALL_LESSONS.map((l) => l.visualizerId));
  for (const id of typeVisualizerIds) {
    if (!registryIds.has(id)) addIssue(`VisualizerId "${id}" is missing from VisualizerRegistry`);
  }
  for (const id of registryIds) {
    if (!typeVisualizerIds.has(id)) addIssue(`VisualizerRegistry case "${id}" is not in VisualizerId union`);
  }
  for (const id of usedVisualizerIds) {
    if (!registryIds.has(id)) addIssue(`Lesson uses unregistered visualizer "${id}"`);
  }

  // ---- Stages ----
  const stageMembership = new Map();
  for (const stage of STAGES) {
    if (!stage.lessonSlugs.length) addIssue(`Stage ${stage.id} has no lessons`);
    for (const slug of stage.lessonSlugs) {
      if (!lessonSlugs.has(slug)) addIssue(`Stage ${stage.id} references missing lesson: ${slug}`);
      if (!stageMembership.has(slug)) stageMembership.set(slug, []);
      stageMembership.get(slug).push(stage.id);
    }
    for (const pre of stage.prerequisites ?? []) {
      if (!stageIds.has(pre)) addIssue(`Stage ${stage.id} references missing prerequisite stage ${pre}`);
      if (pre === stage.id) addIssue(`Stage ${stage.id} lists itself as prerequisite`);
    }
    if (!isNonEmptyBi(stage.title) || !isNonEmptyBi(stage.subtitle)) {
      addIssue(`Stage ${stage.id} missing bilingual title/subtitle`);
    }
  }
  for (const [slug, memberships] of stageMembership.entries()) {
    if (memberships.length > 1) {
      addIssue(`Lesson ${slug} appears in multiple stages: ${memberships.join(", ")}`);
    }
    const lesson = getLessonBySlug(slug);
    if (lesson && !memberships.includes(lesson.stageId)) {
      addIssue(`Lesson ${slug} stageId=${lesson.stageId} but curriculum places it in stage ${memberships.join(", ")}`);
    }
  }

  // ---- Courses & Topics ----
  const groupIds = new Set(COURSE_GROUPS.map((g) => g.id));
  for (const course of COURSES) {
    if (!groupIds.has(course.group)) addIssue(`Course ${course.slug} invalid group ${course.group}`);
    if (!isNonEmptyBi(course.title) || !isNonEmptyBi(course.tagline) || !isNonEmptyBi(course.description)) {
      addIssue(`Course ${course.slug} missing bilingual core fields`);
    }
    const moduleLessonSlugs = [];
    for (const mod of course.modules) {
      const plannedCount = Array.isArray(mod.plannedLessons) ? mod.plannedLessons.length : 0;
      if (!mod.lessonSlugs.length && !plannedCount) addIssue(`Course ${course.slug} module ${mod.id} is empty`);
      for (const slug of mod.lessonSlugs) {
        moduleLessonSlugs.push(slug);
        if (!lessonSlugs.has(slug)) addIssue(`Course ${course.slug} references missing lesson: ${slug}`);
      }
    }
    const dupLessons = duplicates(moduleLessonSlugs);
    if (dupLessons.length) addIssue(`Course ${course.slug} repeats lessons: ${dupLessons.join(", ")}`);
    const totalPlanned = course.modules.reduce(
      (sum, m) => sum + (Array.isArray(m.plannedLessons) ? m.plannedLessons.length : 0),
      0
    );
    if (getCourseLessonSlugs(course).length === 0 && course.contentStatus !== "blueprint" && totalPlanned === 0) {
      addIssue(`Course ${course.slug} has 0 lessons`);
    }
    for (const projectSlug of course.relatedProjectSlugs) {
      if (!projectSlugs.has(projectSlug)) addIssue(`Course ${course.slug} references missing project: ${projectSlug}`);
    }
  }

  for (const topic of TOPIC_CATEGORIES) {
    for (const slug of topic.lessonSlugs) {
      if (!lessonSlugs.has(slug)) addIssue(`Topic ${topic.id} references missing lesson: ${slug}`);
    }
    const dupLessons = duplicates(topic.lessonSlugs);
    if (dupLessons.length) addIssue(`Topic ${topic.id} repeats lessons: ${dupLessons.join(", ")}`);
  }

  // ---- Roles ----
  for (const role of ROLES) {
    if (!isNonEmptyBi(role.title) || !isNonEmptyBi(role.tagline)) {
      addIssue(`Role ${role.slug} missing bilingual title/tagline`);
    }
    if (!Array.isArray(role.levels) || role.levels.length === 0) {
      addIssue(`Role ${role.slug} has no levels`);
    }
    for (const level of role.levels ?? []) {
      for (const item of level.items ?? []) {
        if (item.lessonSlug && !lessonSlugs.has(item.lessonSlug)) {
          addIssue(`Role ${role.slug}/${level.id} references missing lesson: ${item.lessonSlug}`);
        }
        if (item.projectSlug && !projectSlugs.has(item.projectSlug)) {
          addIssue(`Role ${role.slug}/${level.id} references missing project: ${item.projectSlug}`);
        }
        if (!item.lessonSlug && !item.projectSlug && !item.isPlanned) {
          addIssue(`Role ${role.slug}/${level.id} item has neither lesson nor project: ${item.title?.en ?? "?"}`);
        }
      }
    }
  }

  // ---- Lessons ----
  let deepChapterCount = 0;
  let totalQuizCount = 0;
  let totalReadingRefs = 0;
  let totalReadingUrls = 0;
  const lessonStageCounts = {};
  for (const lesson of ALL_LESSONS) {
    lessonStageCounts[lesson.stageId] = (lessonStageCounts[lesson.stageId] ?? 0) + 1;
    if (!isNonEmptyBi(lesson.title) || !isNonEmptyBi(lesson.shortTitle) || !isNonEmptyBi(lesson.summary)) {
      addIssue(`Lesson ${lesson.slug} missing bilingual title/summary`);
    }
    if (!isNonEmptyBi(lesson.whyItMatters) || !isNonEmptyBi(lesson.mentalModel?.heading)) {
      addIssue(`Lesson ${lesson.slug} missing bilingual mental model/why-it-matters`);
    }
    if (!lesson.visualizerId) addIssue(`Lesson ${lesson.slug} missing visualizerId`);
    for (const prereq of lesson.prerequisites ?? []) {
      if (!lessonSlugs.has(prereq)) addIssue(`Lesson ${lesson.slug} references missing prerequisite: ${prereq}`);
      if (prereq === lesson.slug) addIssue(`Lesson ${lesson.slug} lists itself as prerequisite`);
    }

    const requiredCodeLangs =
      lesson.codeMode === "polyglot-backend" || lesson.codeMode === "russian-lang"
        ? ["python", "go", "typescript"]
        : lesson.codeMode === "devops-sre"
          ? ["bash", "yaml", "hcl"]
          : lesson.codeMode === "postgres-dba"
            ? ["sql"]
            : ["c", "rust", "csharp"];
    for (const lang of requiredCodeLangs) {
      if (!lesson.codeExample?.[lang]?.code?.trim()) {
        addIssue(`Lesson ${lesson.slug} missing codeExample.${lang}`);
      }
    }

    if (!Array.isArray(lesson.quiz) || lesson.quiz.length === 0) {
      addIssue(`Lesson ${lesson.slug} has no quiz questions`);
    }
    for (const quiz of lesson.quiz ?? []) {
      totalQuizCount++;
      if (!isNonEmptyBi(quiz.question) || !isNonEmptyBi(quiz.explanation)) {
        addIssue(`Lesson ${lesson.slug} quiz ${quiz.id} missing bilingual text`);
      }
      if (!Array.isArray(quiz.options) || quiz.options.length < 2) {
        addIssue(`Lesson ${lesson.slug} quiz ${quiz.id} needs at least 2 options`);
      }
      if (!Number.isInteger(quiz.correctIndex) || quiz.correctIndex < 0 || quiz.correctIndex >= quiz.options.length) {
        addIssue(`Lesson ${lesson.slug} quiz ${quiz.id} has invalid correctIndex`);
      }
      if (!(quiz.options ?? []).every(isNonEmptyBi)) {
        addIssue(`Lesson ${lesson.slug} quiz ${quiz.id} has non-bilingual option`);
      }
      if (new Set((quiz.options ?? []).map((o) => o.en)).size !== (quiz.options ?? []).length) {
        addIssue(`Lesson ${lesson.slug} quiz ${quiz.id} has duplicate option text`);
      }
    }

    for (const ref of lesson.furtherReading ?? []) {
      totalReadingRefs++;
      if (!ref.title || !ref.author || !isNonEmptyBi(ref.section)) {
        addIssue(`Lesson ${lesson.slug} has incomplete furtherReading entry`);
      }
      if (ref.url) {
        totalReadingUrls++;
        if (!isValidHttpUrl(ref.url)) {
          addIssue(`Lesson ${lesson.slug} furtherReading invalid URL: ${ref.url}`);
        }
      }
    }

    const deep = lesson.deepChapter;
    if (!deep) {
      addIssue(`Lesson ${lesson.slug} is missing a deep chapter`);
      continue;
    }
    deepChapterCount++;
    if (!deep.primer?.terms?.length) addIssue(`Lesson ${lesson.slug} deep primer has no terms`);
    if (!deep.naiveExample?.whyItFailed?.length) addIssue(`Lesson ${lesson.slug} deep naiveExample missing whyItFailed`);
    if (!deep.microSteps?.length) addIssue(`Lesson ${lesson.slug} deep chapter has no microSteps`);
    if (!deep.traps?.length) addIssue(`Lesson ${lesson.slug} deep chapter has no traps`);
    if (!deep.advancedDive?.blocks?.length || !deep.advancedDive?.checklist?.length) {
      addIssue(`Lesson ${lesson.slug} deep advancedDive incomplete`);
    }
    for (const trap of deep.traps ?? []) {
      if (!["compile-error", "crash", "security", "perf"].includes(trap.severity)) {
        addIssue(`Lesson ${lesson.slug} trap has invalid severity: ${trap.severity}`);
      }
    }
    const bridge = deep.nextBridge;
    if (!bridge || !isNonEmptyBi(bridge.text) || !isNonEmptyBi(bridge.nextTitle)) {
      addIssue(`Lesson ${lesson.slug} deep nextBridge incomplete`);
    } else if (bridge.nextSlug !== "complete" && !lessonSlugs.has(bridge.nextSlug)) {
      addIssue(`Lesson ${lesson.slug} deep nextBridge points to missing lesson: ${bridge.nextSlug}`);
    }
  }

  const quizIds = ALL_LESSONS.flatMap((lesson) => (lesson.quiz ?? []).map((quiz) => quiz.id));
  const duplicateQuizIds = duplicates(quizIds);
  if (duplicateQuizIds.length) {
    addIssue(`Duplicate quiz IDs (break SM-2 progress): ${duplicateQuizIds.join(", ")}`);
  }

  // ---- Exercises & Projects ----
  for (const exercise of EXERCISES) {
    if (!isNonEmptyBi(exercise.title) || !isNonEmptyBi(exercise.scenario) || !isNonEmptyBi(exercise.explanation)) {
      addIssue(`Exercise ${exercise.id} missing bilingual text`);
    }
    if (exercise.lessonSlug && !lessonSlugs.has(exercise.lessonSlug)) {
      addIssue(`Exercise ${exercise.id} references missing lesson: ${exercise.lessonSlug}`);
    }
    if (!["Apprentice", "Practitioner", "Expert"].includes(exercise.tier)) {
      addIssue(`Exercise ${exercise.id} invalid tier: ${exercise.tier}`);
    }
    if (!Number.isInteger(exercise.correctIndex) || exercise.correctIndex < 0 || exercise.correctIndex >= exercise.options.length) {
      addIssue(`Exercise ${exercise.id} invalid correctIndex`);
    }
    if (!exercise.options.every(isNonEmptyBi)) addIssue(`Exercise ${exercise.id} has non-bilingual option`);
  }

  const projectTierCounts = {};
  for (const project of PORTFOLIO_PROJECTS) {
    projectTierCounts[project.tier] = (projectTierCounts[project.tier] ?? 0) + 1;
    if (!isNonEmptyBi(project.title) || !isNonEmptyBi(project.tagline) || !isNonEmptyBi(project.interviewPitch)) {
      addIssue(`Project ${project.slug} missing bilingual fields`);
    }
    if (!project.deliverables?.length) addIssue(`Project ${project.slug} has no deliverables`);
    if (!(project.deliverables ?? []).every(isNonEmptyBi)) {
      addIssue(`Project ${project.slug} has non-bilingual deliverable`);
    }
    if (!project.skills?.length) addIssue(`Project ${project.slug} has no skills`);
  }

  // ---- Patterns & Problems ----
  for (const pattern of DSA_PATTERNS) {
    for (const prereq of pattern.prerequisites ?? []) {
      if (!patternIds.has(prereq)) addIssue(`Pattern ${pattern.id} references missing prerequisite: ${prereq}`);
    }
    if (!isNonEmptyBi(pattern.title) || !isNonEmptyBi(pattern.description) || !isNonEmptyBi(pattern.whenToUse)) {
      addIssue(`Pattern ${pattern.id} missing bilingual fields`);
    }
  }
  for (const planned of PLANNED_PROBLEMS) {
    if (!patternIds.has(planned.patternId)) addIssue(`Planned problem ${planned.id} invalid patternId ${planned.patternId}`);
    if (!isNonEmptyBi(planned.title)) addIssue(`Planned problem ${planned.id} missing bilingual title`);
  }

  let testCaseCount = 0;
  const problemDifficultyCounts = {};
  const problemPatternCounts = {};
  const solutionFailures = [];
  let solutionsTested = 0;
  let testRuns = 0;

  for (const problem of ALL_PROBLEMS) {
    problemDifficultyCounts[problem.difficulty] = (problemDifficultyCounts[problem.difficulty] ?? 0) + 1;
    problemPatternCounts[problem.patternId] = (problemPatternCounts[problem.patternId] ?? 0) + 1;

    if (!patternIds.has(problem.patternId)) addIssue(`Problem ${problem.slug} has unknown patternId ${problem.patternId}`);
    if (!isNonEmptyBi(problem.title) || !isNonEmptyBi(problem.summary)) {
      addIssue(`Problem ${problem.slug} missing bilingual title/summary`);
    }
    if (!problem.statement?.length) addIssue(`Problem ${problem.slug} has no statement`);
    if (!problem.examples?.length) addIssue(`Problem ${problem.slug} has no examples`);
    if (!problem.approaches?.length) addIssue(`Problem ${problem.slug} has no approaches`);
    if (!problem.testCases?.length) addIssue(`Problem ${problem.slug} has no test cases`);
    if (problem.relatedLessonSlug && !lessonSlugs.has(problem.relatedLessonSlug)) {
      addIssue(`Problem ${problem.slug} references missing lesson: ${problem.relatedLessonSlug}`);
    }
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(problem.entryFn ?? "")) {
      addIssue(`Problem ${problem.slug} has invalid entryFn: ${problem.entryFn}`);
    }
    for (const lang of ["js", "csharp", "c", "rust"]) {
      if (!problem.starterCode?.[lang]?.trim()) addIssue(`Problem ${problem.slug} missing starterCode.${lang}`);
    }
    for (const approach of problem.approaches ?? []) {
      if (!isNonEmptyBi(approach.label) || !isNonEmptyBi(approach.intuition)) {
        addIssue(`Problem ${problem.slug} approach ${approach.id} missing bilingual text`);
      }
      for (const lang of ["js", "csharp", "c", "rust"]) {
        if (!approach.code?.[lang]?.trim()) addIssue(`Problem ${problem.slug} approach ${approach.id} missing ${lang} code`);
      }
    }
    for (const testCase of problem.testCases ?? []) {
      testCaseCount++;
      try {
        const args = JSON.parse(testCase.argsJson);
        if (!Array.isArray(args)) addIssue(`Problem ${problem.slug} test ${testCase.id} argsJson is not an array`);
      } catch {
        addIssue(`Problem ${problem.slug} test ${testCase.id} has invalid argsJson`);
      }
      try {
        JSON.parse(testCase.expectedJson);
      } catch {
        addIssue(`Problem ${problem.slug} test ${testCase.id} has invalid expectedJson`);
      }
    }

    if (!runSolutions) continue;
    for (const approach of problem.approaches ?? []) {
      const code = approach.code?.js;
      if (!code) continue;
      solutionsTested++;
      for (const testCase of problem.testCases ?? []) {
        testRuns++;
        try {
          const context = { console: { log() {}, error() {}, warn() {}, info() {} } };
          vm.createContext(context);
          vm.runInContext(
            `${code}\n;globalThis.__entry = (typeof ${problem.entryFn} === "function") ? ${problem.entryFn} : undefined;`,
            context,
            { timeout: 1500, filename: `${problem.slug}/${approach.id}.js` }
          );
          if (typeof context.__entry !== "function") {
            solutionFailures.push(`${problem.slug}/${approach.id}/${testCase.id}: entry function "${problem.entryFn}" not found`);
            break;
          }
          const args = JSON.parse(testCase.argsJson);
          const expected = JSON.parse(testCase.expectedJson);
          const actual = context.__entry(...args);
          if (!deepEqual(actual, expected)) {
            solutionFailures.push(
              `${problem.slug}/${approach.id}/${testCase.id}: expected ${testCase.expectedJson}, got ${JSON.stringify(actual)}`
            );
          }
        } catch (error) {
          solutionFailures.push(`${problem.slug}/${approach.id}/${testCase.id}: ${error?.message ?? String(error)}`);
          break;
        }
      }
    }
  }
  for (const failure of solutionFailures) addIssue(`Reference solution failure: ${failure}`);

  const summary = {
    counts: {
      lessons: ALL_LESSONS.length,
      deepChapters: deepChapterCount,
      quizzes: totalQuizCount,
      problems: ALL_PROBLEMS.length,
      patterns: DSA_PATTERNS.length,
      testCases: testCaseCount,
      exercises: EXERCISES.length,
      projects: PORTFOLIO_PROJECTS.length,
      roles: ROLES.length,
      liveRoles: ROLES.filter((r) => r.status === "live").length,
      plannedRoles: ROLES.filter((r) => r.status === "planned").length,
      warRooms: WAR_ROOM_SCENARIOS.length,
      adrLabs: ADR_LABS.length,
      courses: COURSES.length,
      stages: STAGES.length,
      topics: TOPIC_CATEGORIES.length,
      visualizers: registryIds.size,
      visualizersUsed: usedVisualizerIds.size,
      readingRefs: totalReadingRefs,
      readingUrls: totalReadingUrls,
      roleSlugs: roleSlugs.size,
      problemSlugs: problemSlugs.size,
    },
    distributions: {
      lessonStageIds: lessonStageCounts,
      problemDifficulty: problemDifficultyCounts,
      problemPatterns: problemPatternCounts,
      projectTiers: projectTierCounts,
      exerciseTiers: Object.fromEntries(
        ["Apprentice", "Practitioner", "Expert"].map((tier) => [
          tier,
          EXERCISES.filter((exercise) => exercise.tier === tier).length,
        ])
      ),
    },
    solutionVerification: { solutionsTested, testRuns, failures: solutionFailures.length },
    issues,
    ok: issues.length === 0,
  };

  return summary;
}

module.exports = { runAudit };
