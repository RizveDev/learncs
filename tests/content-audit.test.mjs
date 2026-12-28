import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { runAudit } = require("../scripts/lib/content-audit.cjs");

test("content audit passes with all datasets valid and reference solutions green", () => {
  const result = runAudit({ runSolutions: true });
  assert.deepEqual(result.issues, []);
  assert.equal(result.ok, true);

  assert.equal(result.counts.lessons, 146);
  assert.equal(result.counts.deepChapters, 146);
  assert.equal(result.counts.problems, 72);
  assert.equal(result.counts.patterns, 18);
  assert.equal(result.counts.exercises, 86);
  assert.equal(result.counts.projects, 13);
  assert.equal(result.counts.courses, 12);
  assert.equal(result.counts.stages, 8);
  assert.equal(result.counts.warRooms, 6);
  assert.equal(result.counts.adrLabs, 4);
  assert.equal(result.counts.visualizers, 42);
  assert.equal(result.counts.visualizersUsed, 42);
  assert.equal(result.solutionVerification.failures, 0);
  assert.ok(result.solutionVerification.testRuns >= 990);
});
