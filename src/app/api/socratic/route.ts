import { NextResponse, type NextRequest } from "next/server";
import {
  buildSocraticStep,
  type SocraticContextType,
  type SocraticReply,
} from "@/lib/socratic-engine";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const contextType: SocraticContextType =
    body.contextType === "war-room" ? "war-room" : "lesson";
  const contextTitle =
    typeof body.contextTitle === "string" ? body.contextTitle.trim().slice(0, 180) : "";
  const contextSummary =
    typeof body.contextSummary === "string" ? body.contextSummary.trim().slice(0, 600) : "";
  const step = typeof body.step === "number" ? Math.max(1, Math.min(4, Math.round(body.step))) : 1;
  const userThought =
    typeof body.userThought === "string" ? body.userThought.trim().slice(0, 1000) : "";
  const lang: "bn" | "en" = body.lang === "en" ? "en" : "bn";

  const baseReply = buildSocraticStep({
    contextType,
    contextTitle,
    contextSummary,
    step,
    userThought,
    lang,
  });

  // Optional Live AI Socratic upgrade when OPENAI_API_KEY is configured
  const openAiKey = process.env.OPENAI_API_KEY?.trim();
  if (openAiKey && userThought.length >= 4) {
    try {
      const systemPrompt = [
        "You are KarmoLabs Socratic Engineering Coach.",
        "STRICT GUARDRAIL: NEVER give the final answer, full code solution, or root cause directly.",
        "Respond in " + (lang === "bn" ? "Bengali (keeping technical terms in English)" : "concise English") + ".",
        "Briefly validate or gently challenge the learner's thought in 1-2 sentences, then ask EXACTLY ONE probing Socratic question for step " + step + "/4.",
      ].join(" ");

      const llmRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_SOCRATIC_MODEL?.trim() || "gpt-4o-mini",
          temperature: 0.4,
          max_tokens: 220,
          messages: [
            { role: "system", content: systemPrompt },
            {
              role: "user",
              content: `Context (${contextType}): ${contextTitle}\nSummary: ${contextSummary}\nLearner thought: ${userThought}\nAsk step ${step}/4 Socratic question.`,
            },
          ],
        }),
      });

      if (llmRes.ok) {
        const json = (await llmRes.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const aiText = json.choices?.[0]?.message?.content?.trim();
        if (aiText) {
          const liveReply: SocraticReply = {
            ...baseReply,
            feedback: aiText,
            mode: "live-ai",
          };
          return NextResponse.json(liveReply);
        }
      }
    } catch {
      // Silently fall back to deterministic zero-cost Socratic engine
    }
  }

  return NextResponse.json(baseReply);
}
