#!/usr/bin/env node
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { runAudit } = require("./lib/content-audit.cjs");

const args = new Set(process.argv.slice(2));
const jsonMode = args.has("--json");
const skipSolutions = args.has("--no-solutions");

const startedAt = Date.now();
const result = runAudit({ runSolutions: !skipSolutions });
const elapsedMs = Date.now() - startedAt;

if (jsonMode) {
  console.log(JSON.stringify({ ...result, elapsedMs }, null, 2));
} else {
  const c = result.counts;
  console.log("LearnCS content audit");
  console.log(
    `  Lessons: ${c.lessons} (${c.deepChapters} deep chapters, ${c.quizzes} quizzes)`
  );
  console.log(
    `  Practice: ${c.problems} problems across ${c.patterns} patterns, ${c.testCases} test cases, ${c.exercises} exercises`
  );
  console.log(
    `  Tracks: ${c.courses} courses, ${c.stages} stages, ${c.roles} roles (${c.liveRoles} live), ${c.projects} projects`
  );
  console.log(
    `  Principal labs: ${c.warRooms} war rooms, ${c.adrLabs} ADR labs | Visualizers: ${c.visualizersUsed}/${c.visualizers} used`
  );
  console.log(
    `  Reading refs: ${c.readingRefs} total, ${c.readingUrls} with URLs`
  );
  if (result.solutionVerification.solutionsTested > 0) {
    console.log(
      `  JS reference solutions: ${result.solutionVerification.solutionsTested} approaches / ${result.solutionVerification.testRuns} runs, ${result.solutionVerification.failures} failures`
    );
  }
  if (result.ok) {
    console.log(`\nPASS - 0 issues (${elapsedMs} ms)`);
  } else {
    console.error(`\nFAIL - ${result.issues.length} issue(s):`);
    for (const issue of result.issues.slice(0, 100)) console.error(`  - ${issue}`);
    if (result.issues.length > 100) {
      console.error(`  ...and ${result.issues.length - 100} more`);
    }
  }
}

process.exitCode = result.ok ? 0 : 1;
