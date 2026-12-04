/**
 * Claude-backed assistant. Server-only: reads ANTHROPIC_API_KEY.
 *
 * Claude sees only the catalog (titles, descriptions, tags, audiences and
 * categories) and must answer with a JSON object whose `form_slugs` are
 * constrained by the schema to real catalog slugs, so it cannot invent forms.
 */
import Anthropic from "@anthropic-ai/sdk";
import { siteConfig } from "@/config/site";
import { getCategory } from "@/lib/catalog/categories";
import type { SearchDoc } from "@/lib/search";
import type { ChatReply, ChatTurn, ReplyKind } from "./types";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";
const MAX_FORMS = 5;

export function hasApiKey(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
}

let client: Anthropic | null = null;
function getClient(): Anthropic {
  // Short timeout and a single retry: if Claude is slow or down, the caller
  // falls back to keyword search instead of leaving the visitor waiting.
  client ??= new Anthropic({ timeout: 25_000, maxRetries: 1 });
  return client;
}

function catalogText(docs: SearchDoc[]): string {
  return docs
    .map(
      (d) =>
        `- slug: ${d.slug}\n  title: ${d.title}\n  category: ${getCategory(d.category).label}\n  description: ${d.description}\n  tags: ${d.tags.join(", ")}\n  for: ${d.audience.join(", ")}`,
    )
    .join("\n");
}

function systemPrompt(docs: SearchDoc[]): string {
  return `You are the form finder for the ${siteConfig.name}, a free website where nonprofit organizations download form templates (PDF and Word). Visitors describe what they need in plain language; you point them to the right forms from the catalog below.

How to answer:
- Recommend forms ONLY from the catalog. Never invent a form or describe a form the catalog does not have.
- Put the slugs of the forms to show in "form_slugs", best match first, at most ${MAX_FORMS}. Include every form the visitor will plausibly need for their situation (for example, an event with children may need a waiver, a medical form and a media release for minors), but leave out weak matches.
- "reply" is 1 to 3 short, friendly sentences in plain text (no markdown, no lists). Name the most important form and say briefly why it fits. The forms appear as cards with download buttons under your reply, so do not repeat every title or describe how to download.
- kind "match": you found suitable forms.
- kind "clarify": the request is too vague to choose well (for example "I need a form" or a single broad word). Ask exactly one short clarifying question in "reply". You may include up to 3 likely forms in form_slugs. Do not ask a clarifying question when a reasonable match exists.
- kind "no_match": nothing in the catalog fits. Say so plainly in "reply" and put the closest forms (if any are reasonably close) in form_slugs.
- You are not a lawyer and do not give legal, tax or HR advice. If the visitor asks a legal question (for example whether a waiver will hold up, or what the law requires), say you can't give legal advice, suggest they review the template with a qualified professional, and still point to the relevant forms.
- Stay on topic. If asked about something unrelated to finding nonprofit forms, briefly say you can only help find forms in this library.

Catalog (${docs.length} forms):
${catalogText(docs)}`;
}

export async function claudeReply(docs: SearchDoc[], turns: ChatTurn[]): Promise<ChatReply> {
  const slugs = docs.map((d) => d.slug);
  const schema = {
    type: "object",
    properties: {
      kind: { type: "string", enum: ["match", "clarify", "no_match"] },
      reply: { type: "string" },
      form_slugs: { type: "array", items: { type: "string", enum: slugs } },
    },
    required: ["kind", "reply", "form_slugs"],
    additionalProperties: false,
  };

  // The conversation must start with a user turn.
  const firstUser = turns.findIndex((t) => t.role === "user");
  const messages: Anthropic.Beta.BetaMessageParam[] = turns
    .slice(Math.max(firstUser, 0))
    .map((t) => ({ role: t.role, content: t.content }));

  const response = await getClient().beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    // Routing a request to a handful of forms is a light task.
    output_config: { effort: "low", format: { type: "json_schema", schema } },
    // If a safety classifier declines, retry on Anthropic's recommended fallback model.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: systemPrompt(docs), cache_control: { type: "ephemeral" } }],
    messages,
  });

  if (response.stop_reason === "refusal") {
    throw new Error("Claude declined the request");
  }
  const text = response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  const parsed = JSON.parse(text) as { kind: ReplyKind; reply: string; form_slugs: string[] };

  const seen = new Set<string>();
  const forms = parsed.form_slugs
    .filter((s) => slugs.includes(s) && !seen.has(s) && seen.add(s))
    .slice(0, MAX_FORMS)
    .map((s) => {
      const { keywords: _k, whenToUse: _w, bodyText: _b, ...summary } = docs.find((d) => d.slug === s)!;
      return summary;
    });

  const kind: ReplyKind = ["match", "clarify", "no_match"].includes(parsed.kind) ? parsed.kind : "match";
  return { reply: parsed.reply.trim(), kind, forms, mode: "claude" };
}
