import { getSearchDocs } from "@/lib/catalog";
import { buildIndex } from "@/lib/search";
import { claudeReply, hasApiKey } from "./claude";
import { keywordReply } from "./keyword";
import type { ChatReply, ChatTurn } from "./types";

/**
 * Answers a chat conversation. Uses Claude when ANTHROPIC_API_KEY is set and
 * falls back to keyword search when it is missing or the API call fails.
 */
export async function answer(turns: ChatTurn[]): Promise<ChatReply> {
  const docs = await getSearchDocs();
  if (hasApiKey()) {
    try {
      return await claudeReply(docs, turns);
    } catch (err) {
      console.error("[chat] Claude request failed, using keyword fallback:", err instanceof Error ? err.message : err);
    }
  }
  return keywordReply(docs, turns, buildIndex(docs));
}

export * from "./types";
