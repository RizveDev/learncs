import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { loadModule } = require("../scripts/lib/ts-runtime.cjs");
const sync = loadModule(process.cwd(), "src/lib/sync.ts");

test("mergeLessonStatus keeps the stronger status and preserves local-only entries", () => {
  const merged = sync.mergeLessonStatus(
    { a: "learning", b: "done", c: "skip" },
    { a: "done", b: "learning", c: "learning", d: "done" }
  );
  assert.deepEqual(merged, {
    a: "done",
    b: "done",
    c: "learning",
    d: "done",
  });
});

test("mergeStringSets deduplicates while preserving order", () => {
  assert.deepEqual(sync.mergeStringSets(["a", "b"], ["b", "c"]), ["a", "b", "c"]);
});

test("mergeActivityLog keeps the larger daily counter", () => {
  assert.deepEqual(
    sync.mergeActivityLog({ "2026-01-01": 2, "2026-01-02": 1 }, { "2026-01-01": 1, "2026-01-03": 4 }),
    { "2026-01-01": 2, "2026-01-02": 1, "2026-01-03": 4 }
  );
});

test("project merges are additive for checklists and remote-authoritative for text", () => {
  assert.deepEqual(
    sync.mergeProjectChecklist({ p1: ["a"] }, { p1: ["b"], p2: ["x"] }),
    { p1: ["a", "b"], p2: ["x"] }
  );
  assert.deepEqual(
    sync.mergeProjectLinks(
      { p1: "https://local.example", p2: "https://keep.example" },
      { p1: "https://remote.example", p3: "https://new.example" }
    ),
    {
      p1: "https://remote.example",
      p2: "https://keep.example",
      p3: "https://new.example",
    }
  );
  assert.deepEqual(
    sync.mergeProblemNotes(
      { p1: "local draft", p2: "keep me" },
      { p1: "remote note", p2: "" }
    ),
    { p1: "remote note", p2: "keep me" }
  );
});

test("enqueueOperation coalesces by row key and caps queue length", () => {
  const first = {
    id: "1",
    userId: "u1",
    kind: "problem",
    slug: "two-sum",
    solved: false,
    bookmarked: false,
    note: "",
  };
  const second = { ...first, id: "2", solved: true };
  const queue = sync.enqueueOperation(sync.enqueueOperation([], first), second);
  assert.equal(queue.length, 1);
  assert.equal(queue[0].solved, true);

  let big = [];
  for (let i = 0; i < 510; i++) {
    big = sync.enqueueOperation(big, {
      id: `op-${i}`,
      userId: "u1",
      kind: "lesson",
      slug: `lesson-${i}`,
      status: "done",
    });
  }
  assert.equal(big.length, 500);
});

test("parseSyncQueue filters malformed persisted operations", () => {
  const parsed = sync.parseSyncQueue(
    JSON.stringify([
      { id: "1", userId: "u1", kind: "lesson", slug: "a", status: "done" },
      { id: "2", userId: "u1", kind: "lesson", slug: "a", status: "bogus" },
      { id: "3", userId: "u1", kind: "unknown" },
      null,
      { id: "4", userId: "u1", kind: "activity", date: "2026-01-01", count: 2 },
    ])
  );
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].kind, "lesson");
  assert.equal(parsed[1].kind, "activity");
  assert.deepEqual(sync.parseSyncQueue("not json"), []);
  assert.deepEqual(sync.parseSyncQueue(null), []);
});

test("operationsForUser and removeOperation operate on queue snapshots", () => {
  const queue = [
    { id: "1", userId: "u1", kind: "lesson", slug: "a", status: "done" },
    { id: "2", userId: "u2", kind: "lesson", slug: "b", status: "learning" },
    { id: "3", userId: "u1", kind: "lesson", slug: "c", status: null },
  ];
  assert.equal(sync.operationsForUser(queue, "u1").length, 2);
  assert.equal(sync.removeOperation(queue, "1").length, 2);
});
