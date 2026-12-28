export type CompiledLang = "csharp" | "c" | "rust";

export const ALLOWED_COMPILED_LANGS: ReadonlySet<string> = new Set([
  "csharp",
  "c",
  "rust",
]);
export const MAX_CODE_BYTES = 64 * 1024;
export const MAX_STDIN_BYTES = 64 * 1024;
export const MAX_JSON_BODY_BYTES = 128 * 1024;

export interface ValidatedJudgePayload {
  lang: CompiledLang;
  code: string;
  stdin: string;
}

export type JudgeValidationFailure = {
  ok: false;
  status: number;
  error: string;
  message: string;
};

export type JudgeValidationResult =
  | { ok: true; value: ValidatedJudgePayload }
  | JudgeValidationFailure;

/** Validates and normalizes the JSON payload accepted by /api/judge. */
export function validateJudgePayload(body: unknown): JudgeValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      ok: false,
      status: 400,
      error: "invalid-payload",
      message: "Request body must be a JSON object.",
    };
  }

  const { lang, code, stdin } = body as {
    lang?: unknown;
    code?: unknown;
    stdin?: unknown;
  };

  if (typeof lang !== "string" || !ALLOWED_COMPILED_LANGS.has(lang)) {
    return {
      ok: false,
      status: 400,
      error: "invalid-lang",
      message: 'Field "lang" must be one of "csharp", "c", or "rust".',
    };
  }

  if (typeof code !== "string" || code.trim().length === 0) {
    return {
      ok: false,
      status: 400,
      error: "invalid-code",
      message: 'Field "code" must be a non-empty string.',
    };
  }

  if (Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES) {
    return {
      ok: false,
      status: 400,
      error: "code-too-large",
      message: "Code must be at most 64KB.",
    };
  }

  const stdinStr = typeof stdin === "string" ? stdin : "";
  if (Buffer.byteLength(stdinStr, "utf8") > MAX_STDIN_BYTES) {
    return {
      ok: false,
      status: 400,
      error: "stdin-too-large",
      message: "stdin must be at most 64KB.",
    };
  }

  return {
    ok: true,
    value: { lang: lang as CompiledLang, code, stdin: stdinStr },
  };
}
