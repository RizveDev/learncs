import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { loadModule } = require("../scripts/lib/ts-runtime.cjs");
const judge = loadModule(process.cwd(), "src/lib/judge-validation.ts");

test("accepts valid c, csharp, and rust payloads with optional stdin", () => {
  for (const lang of ["c", "csharp", "rust"]) {
    const result = judge.validateJudgePayload({ lang, code: "int main(){}" });
    assert.equal(result.ok, true);
    assert.equal(result.value.lang, lang);
    assert.equal(result.value.stdin, "");
  }
  const withStdin = judge.validateJudgePayload({ lang: "c", code: "x", stdin: "42\n" });
  assert.equal(withStdin.ok, true);
  assert.equal(withStdin.value.stdin, "42\n");
});

test("rejects invalid payloads with 400 errors", () => {
  const cases = [
    [null, "invalid-payload"],
    [[], "invalid-payload"],
    [{ lang: "js", code: "x" }, "invalid-lang"],
    [{ lang: "c", code: "   " }, "invalid-code"],
    [{ lang: "c", code: "x".repeat(judge.MAX_CODE_BYTES + 1) }, "code-too-large"],
    [
      { lang: "c", code: "x", stdin: "y".repeat(judge.MAX_STDIN_BYTES + 1) },
      "stdin-too-large",
    ],
  ];
  for (const [payload, expectedError] of cases) {
    const result = judge.validateJudgePayload(payload);
    assert.equal(result.ok, false);
    assert.equal(result.status, 400);
    assert.equal(result.error, expectedError);
  }
});
