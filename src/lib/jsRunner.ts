import type { ProblemTestCase } from "@/types/content";

export interface JudgeTestResult {
  id: string;
  inputDisplay: string;
  expected: string;
  actual: string;
  passed: boolean;
  runtimeMs: number;
  stdout: string;
  error?: string;
}

export interface JudgeRunResponse {
  ok: boolean;
  results: JudgeTestResult[];
  passedCount: number;
  totalCount: number;
  fatalError?: string;
}

const VALID_FN_IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

function buildWorkerSource(): string {
  return `"use strict";

function formatVal(val) {
  if (val === undefined) return "undefined";
  if (typeof val === "number") {
    if (Number.isNaN(val)) return "NaN";
    if (!Number.isFinite(val)) return String(val);
    return Object.is(val, -0) ? "0" : JSON.stringify(val);
  }
  if (typeof val === "bigint") return val.toString() + "n";
  if (typeof val === "function") return "[Function " + (val.name || "anonymous") + "]";
  try {
    return JSON.stringify(val, function (_k, v) {
      if (typeof v === "bigint") return v.toString() + "n";
      if (typeof v === "number") {
        if (Number.isNaN(v)) return "NaN";
        if (v === Infinity) return "Infinity";
        if (v === -Infinity) return "-Infinity";
        if (Object.is(v, -0)) return 0;
      }
      return v;
    });
  } catch (_e) {
    try {
      return String(val);
    } catch (_e2) {
      return "[Unserializable]";
    }
  }
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a === "number" && typeof b === "number" && Number.isNaN(a) && Number.isNaN(b)) {
    return true;
  }
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") {
    return false;
  }
  var aIsArr = Array.isArray(a);
  var bIsArr = Array.isArray(b);
  if (aIsArr !== bIsArr) return false;
  if (aIsArr) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  var aKeys = Object.keys(a);
  var bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;
  for (var j = 0; j < aKeys.length; j++) {
    var k = aKeys[j];
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
    if (!deepEqual(a[k], b[k])) return false;
  }
  return true;
}

self.onmessage = function (ev) {
  var payload = ev.data;
  var userCode = payload.userCode;
  var entryFn = payload.entryFn;
  var testCases = payload.testCases || [];

  var MAX_LOG_CHARS = 8192;
  var currentLogs = [];
  var currentLogLen = 0;

  function appendLog(args) {
    if (currentLogLen >= MAX_LOG_CHARS) return;
    var parts = [];
    for (var i = 0; i < args.length; i++) {
      var item = args[i];
      parts.push(typeof item === "string" ? item : formatVal(item));
    }
    var line = parts.join(" ");
    var remaining = MAX_LOG_CHARS - currentLogLen;
    if (line.length > remaining) {
      currentLogs.push(line.slice(0, remaining) + "... [truncated]");
      currentLogLen = MAX_LOG_CHARS;
    } else {
      currentLogs.push(line);
      currentLogLen += line.length + 1;
    }
  }

  var sandboxConsole = {
    log: function () { appendLog(arguments); },
    info: function () { appendLog(arguments); },
    warn: function () { appendLog(arguments); },
    error: function () { appendLog(arguments); },
    debug: function () { appendLog(arguments); }
  };

  var fn;
  try {
    var factory = new Function(
      "console",
      userCode + "\\n;return (typeof " + entryFn + " === 'function') ? " + entryFn + " : undefined;"
    );
    fn = factory(sandboxConsole);
  } catch (err) {
    self.postMessage({
      ok: false,
      results: [],
      passedCount: 0,
      totalCount: testCases.length,
      fatalError: err && err.message ? String(err.name ? err.name + ": " + err.message : err.message) : String(err)
    });
    return;
  }

  if (typeof fn !== "function") {
    self.postMessage({
      ok: false,
      results: [],
      passedCount: 0,
      totalCount: testCases.length,
      fatalError: "Function '" + entryFn + "' was not found. Make sure you keep the exact function name."
    });
    return;
  }

  var results = [];
  var passedCount = 0;

  for (var idx = 0; idx < testCases.length; idx++) {
    var tc = testCases[idx];
    currentLogs = [];
    currentLogLen = 0;

    var args;
    var expectedVal;
    try {
      args = JSON.parse(tc.argsJson);
      if (!Array.isArray(args)) {
        throw new Error("Test case argsJson must be a JSON array.");
      }
      expectedVal = JSON.parse(tc.expectedJson);
    } catch (parseErr) {
      results.push({
        id: tc.id,
        inputDisplay: tc.inputDisplay,
        expected: tc.expectedJson,
        actual: "",
        passed: false,
        runtimeMs: 0,
        stdout: "",
        error: "Invalid test case data: " + (parseErr && parseErr.message ? parseErr.message : String(parseErr))
      });
      continue;
    }

    var t0 = performance.now();
    try {
      var actualVal = fn.apply(undefined, args);
      var runtimeMs = Math.round((performance.now() - t0) * 100) / 100;
      var passed = deepEqual(actualVal, expectedVal);
      if (passed) passedCount++;
      results.push({
        id: tc.id,
        inputDisplay: tc.inputDisplay,
        expected: formatVal(expectedVal),
        actual: formatVal(actualVal),
        passed: passed,
        runtimeMs: runtimeMs,
        stdout: currentLogs.join("\\n")
      });
    } catch (runErr) {
      var errRuntimeMs = Math.round((performance.now() - t0) * 100) / 100;
      results.push({
        id: tc.id,
        inputDisplay: tc.inputDisplay,
        expected: formatVal(expectedVal),
        actual: "",
        passed: false,
        runtimeMs: errRuntimeMs,
        stdout: currentLogs.join("\\n"),
        error: runErr && runErr.message ? String(runErr.name ? runErr.name + ": " + runErr.message : runErr.message) : String(runErr)
      });
    }
  }

  self.postMessage({
    ok: passedCount === testCases.length,
    results: results,
    passedCount: passedCount,
    totalCount: testCases.length
  });
};
`;
}

export function runJsTests(
  userCode: string,
  entryFn: string,
  testCases: ProblemTestCase[],
  timeoutMs = 2000
): Promise<JudgeRunResponse> {
  const totalCount = testCases.length;

  if (!VALID_FN_IDENT.test(entryFn)) {
    return Promise.resolve({
      ok: false,
      results: [],
      passedCount: 0,
      totalCount,
      fatalError: `Invalid entry function identifier: "${entryFn}".`,
    });
  }

  if (typeof window === "undefined" || typeof Worker === "undefined" || typeof Blob === "undefined") {
    return Promise.resolve({
      ok: false,
      results: [],
      passedCount: 0,
      totalCount,
      fatalError: "Web Workers are not available in this environment.",
    });
  }

  return new Promise<JudgeRunResponse>((resolve) => {
    const workerSrc = buildWorkerSource();
    const blob = new Blob([workerSrc], { type: "application/javascript" });
    const workerUrl = URL.createObjectURL(blob);
    let worker: Worker;

    try {
      worker = new Worker(workerUrl);
    } catch (err) {
      URL.revokeObjectURL(workerUrl);
      resolve({
        ok: false,
        results: [],
        passedCount: 0,
        totalCount,
        fatalError: err instanceof Error ? err.message : "Failed to initialize sandbox worker.",
      });
      return;
    }

    let settled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    };

    const finish = (response: JudgeRunResponse) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(response);
    };

    timer = setTimeout(() => {
      finish({
        ok: false,
        results: [],
        passedCount: 0,
        totalCount,
        fatalError: `Time Limit Exceeded (>${timeoutMs}ms). Check for infinite loops or high time complexity.`,
      });
    }, timeoutMs);

    worker.onmessage = (ev: MessageEvent<JudgeRunResponse>) => {
      finish(ev.data);
    };

    worker.onerror = (ev: ErrorEvent) => {
      finish({
        ok: false,
        results: [],
        passedCount: 0,
        totalCount,
        fatalError: ev.message || "Unexpected runtime error inside sandbox worker.",
      });
    };

    worker.postMessage({ userCode, entryFn, testCases });
  });
}
