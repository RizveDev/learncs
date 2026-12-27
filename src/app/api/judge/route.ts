import { NextRequest, NextResponse } from "next/server";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { ProblemLang } from "@/types/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type CompiledLang = "csharp" | "c" | "rust";

const ALLOWED_COMPILED_LANGS = new Set<string>(["csharp", "c", "rust"]);
const MAX_CODE_BYTES = 64 * 1024;
const MAX_STDIN_BYTES = 64 * 1024;
const MAX_OUTPUT_BYTES = 64 * 1024;
const CSHARP_COMPILE_TIMEOUT_MS = 25000;
const NATIVE_COMPILE_TIMEOUT_MS = 10000;
const RUN_TIMEOUT_MS = 3000;
const JUDGE0_FETCH_TIMEOUT_MS = 25000;

const JUDGE0_LANG_IDS: Record<CompiledLang, number> = {
  c: 50,
  csharp: 51,
  rust: 73,
};

function extractHostname(hostHeader: string | null): string {
  if (!hostHeader) return "";
  const trimmed = hostHeader.trim().toLowerCase();
  if (trimmed.startsWith("[")) {
    const end = trimmed.indexOf("]");
    return end !== -1 ? trimmed.slice(1, end) : trimmed;
  }
  const colonIdx = trimmed.lastIndexOf(":");
  if (colonIdx !== -1 && trimmed.indexOf(":") === colonIdx) {
    return trimmed.slice(0, colonIdx);
  }
  return trimmed;
}

function isLoopbackHost(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function isLoopbackRequest(req: NextRequest): boolean {
  const forwardedHost = req.headers.get("x-forwarded-host");
  if (forwardedHost) {
    const first = forwardedHost.split(",")[0] ?? "";
    if (!isLoopbackHost(extractHostname(first))) return false;
  }
  const hostHeader = req.headers.get("host");
  if (hostHeader) {
    return isLoopbackHost(extractHostname(hostHeader));
  }
  try {
    return isLoopbackHost(extractHostname(new URL(req.url).hostname));
  } catch {
    return false;
  }
}

function isJudge0Configured(): boolean {
  return Boolean(process.env.JUDGE0_API_URL && process.env.JUDGE0_API_URL.trim().length > 0);
}

function isLocalJudgeAllowed(req: NextRequest): boolean {
  return process.env.ENABLE_LOCAL_JUDGE === "true" && isLoopbackRequest(req);
}

interface ExecResult {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  truncated: boolean;
  durationMs: number;
  spawnError?: string;
}

function runCommandSafe(
  command: string,
  args: string[],
  options: { cwd: string; stdin?: string; timeoutMs: number; maxBytes: number }
): Promise<ExecResult> {
  return new Promise((resolve) => {
    const startedAt = Date.now();
    const stdoutChunks: Buffer[] = [];
    const stderrChunks: Buffer[] = [];
    let stdoutLen = 0;
    let stderrLen = 0;
    let timedOut = false;
    let truncated = false;
    let settled = false;

    const child = spawn(command, args, {
      cwd: options.cwd,
      shell: false,
      windowsHide: true,
      stdio: ["pipe", "pipe", "pipe"],
    });

    const timer = setTimeout(() => {
      timedOut = true;
      try {
        child.kill("SIGKILL");
      } catch {}
    }, options.timeoutMs);

    const finalize = (exitCode: number | null, spawnError?: string) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout: Buffer.concat(stdoutChunks).toString("utf8"),
        stderr: Buffer.concat(stderrChunks).toString("utf8"),
        exitCode,
        timedOut,
        truncated,
        durationMs: Date.now() - startedAt,
        spawnError,
      });
    };

    const pushChunk = (target: "stdout" | "stderr", chunk: Buffer) => {
      const currentLen = target === "stdout" ? stdoutLen : stderrLen;
      if (currentLen >= options.maxBytes) {
        truncated = true;
        return;
      }
      const remaining = options.maxBytes - currentLen;
      const slice = chunk.length > remaining ? chunk.subarray(0, remaining) : chunk;
      if (chunk.length > remaining) truncated = true;
      if (target === "stdout") {
        stdoutChunks.push(slice);
        stdoutLen += slice.length;
      } else {
        stderrChunks.push(slice);
        stderrLen += slice.length;
      }
    };

    child.stdout?.on("data", (d: Buffer) => pushChunk("stdout", d));
    child.stderr?.on("data", (d: Buffer) => pushChunk("stderr", d));

    child.on("error", (err) => {
      finalize(null, err.message);
    });

    child.on("close", (code) => {
      finalize(code);
    });

    if (child.stdin) {
      child.stdin.on("error", () => {});
      if (options.stdin) {
        child.stdin.write(options.stdin);
      }
      child.stdin.end();
    }
  });
}

async function runWithJudge0(lang: CompiledLang, code: string, stdin: string) {
  const baseUrl = (process.env.JUDGE0_API_URL ?? "").trim().replace(/\/+$/, "");
  const endpoint = `${baseUrl}/submissions?base64_encoded=false&wait=true`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (process.env.JUDGE0_API_KEY) {
    headers["X-Auth-Token"] = process.env.JUDGE0_API_KEY;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), JUDGE0_FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        language_id: JUDGE0_LANG_IDS[lang],
        source_code: code,
        stdin,
        cpu_time_limit: 5,
        wall_time_limit: 5,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return NextResponse.json(
        {
          ok: false,
          mode: "judge0",
          error: "judge0-upstream-error",
          stderr: errText.slice(0, MAX_OUTPUT_BYTES) || `Judge0 returned HTTP ${res.status}.`,
        },
        { status: 502 }
      );
    }

    const data = (await res.json()) as {
      stdout?: string | null;
      stderr?: string | null;
      compile_output?: string | null;
      message?: string | null;
      time?: string | null;
      status?: { id?: number; description?: string };
    };

    const statusId = data.status?.id ?? 0;
    const stdout = (data.stdout ?? "").slice(0, MAX_OUTPUT_BYTES);
    const stderr = (data.stderr ?? data.message ?? "").slice(0, MAX_OUTPUT_BYTES);
    const compileOutput = (data.compile_output ?? "").slice(0, MAX_OUTPUT_BYTES);
    const timeSec = data.time ? Number.parseFloat(data.time) : NaN;

    return NextResponse.json({
      ok: statusId === 3 && !stderr && !compileOutput,
      mode: "judge0",
      status: data.status?.description ?? "Completed",
      stdout,
      stderr,
      compileOutput,
      timeMs: Number.isFinite(timeSec) ? Math.round(timeSec * 1000) : undefined,
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        ok: false,
        mode: "judge0",
        error: isAbort ? "judge0-timeout" : "judge0-network-error",
        stderr: isAbort
          ? "Judge0 request timed out."
          : err instanceof Error
            ? err.message
            : "Failed to contact Judge0 API.",
      },
      { status: 504 }
    );
  } finally {
    clearTimeout(timer);
  }
}

function formatCombinedOutput(stderr: string, stdout: string): string {
  return [stderr.trim(), stdout.trim()].filter(Boolean).join("\n");
}

async function runWithLocalCompiler(lang: CompiledLang, code: string, stdin: string) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "learncs-judge-"));
  const exeExt = process.platform === "win32" ? ".exe" : "";

  try {
    if (lang === "c") {
      const srcPath = path.join(tmpDir, "main.c");
      const outPath = path.join(tmpDir, `main${exeExt}`);
      await fs.writeFile(srcPath, code, "utf8");

      const compileRes = await runCommandSafe(
        "gcc",
        [srcPath, "-O2", "-std=c11", "-o", outPath],
        { cwd: tmpDir, timeoutMs: NATIVE_COMPILE_TIMEOUT_MS, maxBytes: MAX_OUTPUT_BYTES }
      );
      if (compileRes.spawnError) {
        return NextResponse.json(
          {
            ok: false,
            mode: "local",
            status: "Compiler Not Found",
            stdout: "",
            stderr: "",
            compileOutput: `gcc could not be started: ${compileRes.spawnError}`,
          },
          { status: 500 }
        );
      }
      if (compileRes.timedOut || compileRes.exitCode !== 0) {
        const compileDiag = formatCombinedOutput(compileRes.stderr, compileRes.stdout);
        return NextResponse.json({
          ok: false,
          mode: "local",
          status: compileRes.timedOut ? "Compile Timeout" : "Compilation Error",
          stdout: "",
          stderr: "",
          compileOutput:
            compileDiag +
            (compileRes.timedOut
              ? `${compileDiag ? "\n" : ""}[Compile timed out after ${NATIVE_COMPILE_TIMEOUT_MS / 1000}s]`
              : ""),
          timeMs: compileRes.durationMs,
          exitCode: compileRes.exitCode,
        });
      }

      const runRes = await runCommandSafe(outPath, [], {
        cwd: tmpDir,
        stdin,
        timeoutMs: RUN_TIMEOUT_MS,
        maxBytes: MAX_OUTPUT_BYTES,
      });
      return NextResponse.json({
        ok: !runRes.timedOut && !runRes.spawnError && runRes.exitCode === 0,
        mode: "local",
        status: runRes.timedOut
          ? "Time Limit Exceeded"
          : runRes.exitCode === 0
            ? "Accepted"
            : "Runtime Error",
        stdout: runRes.stdout + (runRes.truncated ? "\n[output truncated at 64KB]" : ""),
        stderr:
          (runRes.spawnError || runRes.stderr) +
          (runRes.timedOut ? `\n[Timed out after ${RUN_TIMEOUT_MS / 1000}s]` : ""),
        compileOutput: "",
        timeMs: runRes.durationMs,
        exitCode: runRes.exitCode,
      });
    }

    if (lang === "rust") {
      const srcPath = path.join(tmpDir, "main.rs");
      const outPath = path.join(tmpDir, `main${exeExt}`);
      await fs.writeFile(srcPath, code, "utf8");

      const compileRes = await runCommandSafe(
        "rustc",
        [srcPath, "-O", "--edition=2021", "-o", outPath],
        { cwd: tmpDir, timeoutMs: NATIVE_COMPILE_TIMEOUT_MS, maxBytes: MAX_OUTPUT_BYTES }
      );
      if (compileRes.spawnError) {
        return NextResponse.json(
          {
            ok: false,
            mode: "local",
            status: "Compiler Not Found",
            stdout: "",
            stderr: "",
            compileOutput: `rustc could not be started: ${compileRes.spawnError}`,
          },
          { status: 500 }
        );
      }
      if (compileRes.timedOut || compileRes.exitCode !== 0) {
        const compileDiag = formatCombinedOutput(compileRes.stderr, compileRes.stdout);
        return NextResponse.json({
          ok: false,
          mode: "local",
          status: compileRes.timedOut ? "Compile Timeout" : "Compilation Error",
          stdout: "",
          stderr: "",
          compileOutput:
            compileDiag +
            (compileRes.timedOut
              ? `${compileDiag ? "\n" : ""}[Compile timed out after ${NATIVE_COMPILE_TIMEOUT_MS / 1000}s]`
              : ""),
          timeMs: compileRes.durationMs,
          exitCode: compileRes.exitCode,
        });
      }

      const runRes = await runCommandSafe(outPath, [], {
        cwd: tmpDir,
        stdin,
        timeoutMs: RUN_TIMEOUT_MS,
        maxBytes: MAX_OUTPUT_BYTES,
      });
      return NextResponse.json({
        ok: !runRes.timedOut && !runRes.spawnError && runRes.exitCode === 0,
        mode: "local",
        status: runRes.timedOut
          ? "Time Limit Exceeded"
          : runRes.exitCode === 0
            ? "Accepted"
            : "Runtime Error",
        stdout: runRes.stdout + (runRes.truncated ? "\n[output truncated at 64KB]" : ""),
        stderr:
          (runRes.spawnError || runRes.stderr) +
          (runRes.timedOut ? `\n[Timed out after ${RUN_TIMEOUT_MS / 1000}s]` : ""),
        compileOutput: "",
        timeMs: runRes.durationMs,
        exitCode: runRes.exitCode,
      });
    }

    // csharp: compile first with generous compile timeout, then run built .dll with strict runtime timeout
    const csprojPath = path.join(tmpDir, "JudgeApp.csproj");
    const programPath = path.join(tmpDir, "Program.cs");
    const outDir = path.join(tmpDir, "out");
    const dllPath = path.join(outDir, "JudgeApp.dll");
    const csprojXml = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>
`;
    await Promise.all([
      fs.writeFile(csprojPath, csprojXml, "utf8"),
      fs.writeFile(programPath, code, "utf8"),
    ]);

    const compileRes = await runCommandSafe(
      "dotnet",
      ["build", csprojPath, "--nologo", "-v", "quiet", "-c", "Release", "-o", outDir],
      {
        cwd: tmpDir,
        timeoutMs: CSHARP_COMPILE_TIMEOUT_MS,
        maxBytes: MAX_OUTPUT_BYTES,
      }
    );

    if (compileRes.spawnError) {
      return NextResponse.json(
        {
          ok: false,
          mode: "local",
          status: "Compiler Not Found",
          stdout: "",
          stderr: "",
          compileOutput: `dotnet could not be started: ${compileRes.spawnError}`,
        },
        { status: 500 }
      );
    }

    if (compileRes.timedOut || compileRes.exitCode !== 0) {
      const compileDiag = formatCombinedOutput(compileRes.stderr, compileRes.stdout);
      return NextResponse.json({
        ok: false,
        mode: "local",
        status: compileRes.timedOut ? "Compile Timeout" : "Compilation Error",
        stdout: "",
        stderr: "",
        compileOutput:
          compileDiag +
          (compileRes.timedOut
            ? `${compileDiag ? "\n" : ""}[Compile timed out after ${CSHARP_COMPILE_TIMEOUT_MS / 1000}s]`
            : ""),
        timeMs: compileRes.durationMs,
        exitCode: compileRes.exitCode,
      });
    }

    const runRes = await runCommandSafe("dotnet", [dllPath], {
      cwd: tmpDir,
      stdin,
      timeoutMs: RUN_TIMEOUT_MS,
      maxBytes: MAX_OUTPUT_BYTES,
    });

    if (runRes.spawnError) {
      return NextResponse.json(
        {
          ok: false,
          mode: "local",
          status: "Runtime Error",
          stdout: "",
          stderr: `dotnet runtime could not be started: ${runRes.spawnError}`,
          compileOutput: "",
          timeMs: runRes.durationMs,
          exitCode: runRes.exitCode,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: !runRes.timedOut && runRes.exitCode === 0,
      mode: "local",
      status: runRes.timedOut
        ? "Time Limit Exceeded"
        : runRes.exitCode === 0
          ? "Accepted"
          : "Runtime Error",
      stdout: runRes.stdout + (runRes.truncated ? "\n[output truncated at 64KB]" : ""),
      stderr:
        runRes.stderr +
        (runRes.timedOut ? `\n[Timed out after ${RUN_TIMEOUT_MS / 1000}s]` : ""),
      compileOutput: "",
      timeMs: runRes.durationMs,
      exitCode: runRes.exitCode,
    });
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

export async function GET(req: NextRequest) {
  const localCompiler = isLocalJudgeAllowed(req);
  const judge0 = isJudge0Configured();
  const availableLangs: ProblemLang[] = ["js"];
  if (localCompiler || judge0) {
    availableLangs.push("csharp", "c", "rust");
  }
  return NextResponse.json({ localCompiler, judge0, availableLangs });
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "invalid-json", message: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "invalid-payload", message: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const { lang, code, stdin } = body as {
    lang?: unknown;
    code?: unknown;
    stdin?: unknown;
  };

  if (typeof lang !== "string" || !ALLOWED_COMPILED_LANGS.has(lang)) {
    return NextResponse.json(
      {
        error: "invalid-lang",
        message: 'Field "lang" must be one of "csharp", "c", or "rust".',
      },
      { status: 400 }
    );
  }

  if (typeof code !== "string" || code.trim().length === 0) {
    return NextResponse.json(
      { error: "invalid-code", message: 'Field "code" must be a non-empty string.' },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES) {
    return NextResponse.json(
      { error: "code-too-large", message: "Code must be at most 64KB." },
      { status: 400 }
    );
  }

  const stdinStr = typeof stdin === "string" ? stdin : "";
  if (Buffer.byteLength(stdinStr, "utf8") > MAX_STDIN_BYTES) {
    return NextResponse.json(
      { error: "stdin-too-large", message: "stdin must be at most 64KB." },
      { status: 400 }
    );
  }

  const compiledLang = lang as CompiledLang;

  if (isJudge0Configured()) {
    return runWithJudge0(compiledLang, code, stdinStr);
  }

  if (isLocalJudgeAllowed(req)) {
    return runWithLocalCompiler(compiledLang, code, stdinStr);
  }

  return NextResponse.json(
    {
      error: "remote-judge-disabled",
      message: {
        bn: "রিমোট কম্পাইলার (C# / C / Rust) এখন বন্ধ আছে। তাৎক্ষণিক রান ও টেস্টের জন্য JavaScript (Browser Sandbox) মোড ব্যবহার করুন, অথবা লোকাল মেশিনে ENABLE_LOCAL_JUDGE=true সেট করুন কিংবা প্রোডাকশনে JUDGE0_API_URL কনফিগার করুন।",
        en: "Remote compiler (C# / C / Rust) is currently disabled. Use JavaScript (Browser Sandbox) mode for instant execution and testing, or set ENABLE_LOCAL_JUDGE=true locally / configure JUDGE0_API_URL in production.",
      },
    },
    { status: 503 }
  );
}
