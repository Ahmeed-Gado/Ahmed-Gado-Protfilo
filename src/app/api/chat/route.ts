import { NextResponse } from "next/server";
import { buildSystemPrompt, createRateLimiter, parseMessages } from "@/lib/chat";

const MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
const REQUEST_TIMEOUT_MS = 20_000;
const allow = createRateLimiter(12, 60_000);

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const client = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(client)) return fail("Too many messages. Please wait a minute.", 429);

  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) return fail("Invalid message.", 400);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error("Chat unavailable: OPENAI_API_KEY is not set");
    return fail("The assistant is offline.", 503);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: MODEL, messages: [{ role: "system", content: buildSystemPrompt() }, ...messages], temperature: 0.4, max_tokens: 350 }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`OpenAI responded ${response.status}`);

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) throw new Error("OpenAI returned no text");
    return NextResponse.json({ role: "assistant", content });
  } catch (error) {
    console.error("Chat request failed:", error instanceof Error ? error.message : error);
    return fail("The assistant could not answer.", 502);
  }
}
