import { NextResponse } from "next/server";
import { answer, MAX_MESSAGE_CHARS, MAX_TURNS, type ChatTurn } from "@/lib/assistant";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseTurns(body: unknown): ChatTurn[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const raw = (body as { messages: unknown[] }).messages;
  const turns: ChatTurn[] = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (text) turns.push({ role, content: text });
  }
  if (!turns.length || turns[turns.length - 1].role !== "user") return null;
  return turns;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send JSON like {\"messages\":[{\"role\":\"user\",\"content\":\"...\"}]}." }, { status: 400 });
  }
  const turns = parseTurns(body);
  if (!turns) {
    return NextResponse.json(
      { error: "The conversation must be a list of messages ending with a non-empty user message." },
      { status: 400 },
    );
  }
  try {
    return NextResponse.json(await answer(turns));
  } catch (err) {
    console.error("[chat] unexpected error:", err);
    return NextResponse.json({ error: "The assistant couldn't answer just now. Please try again, or search the library." }, { status: 500 });
  }
}
