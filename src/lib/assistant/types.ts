import type { FormSummary } from "@/lib/search";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export type ReplyKind = "match" | "clarify" | "no_match";

export interface ChatReply {
  /** Short plain-text answer shown in the chat bubble. */
  reply: string;
  kind: ReplyKind;
  /** Forms to show as cards under the reply, best first. */
  forms: FormSummary[];
  /** Which engine produced the answer. */
  mode: "claude" | "keyword";
}

export const MAX_MESSAGE_CHARS = 1000;
export const MAX_TURNS = 12;
