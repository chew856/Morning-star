/**
 * Keyword assistant: answers chat requests with plain search ranking. Used
 * when ANTHROPIC_API_KEY is not set, or if the Claude request fails, so the
 * chat always works.
 */
import { buildIndex, rankForms, type IndexedDoc, type SearchDoc } from "@/lib/search";
import type { ChatReply, ChatTurn } from "./types";

const MAX_RESULTS = 5;
/** Broadly useful forms suggested when nothing matches. */
const STARTER_SLUGS = ["volunteer-application", "liability-waiver-release", "donation-form", "incident-accident-report"];

const CLARIFY_QUESTION =
  "Happy to help. Who is the form for (staff, volunteers, participants, donors or your board), and what should it do?";

function summarize(doc: SearchDoc) {
  const { keywords: _k, whenToUse: _w, bodyText: _b, ...summary } = doc;
  return summary;
}

function listTitles(docs: SearchDoc[]): string {
  const titles = docs.map((d) => d.title);
  if (titles.length <= 1) return titles.join("");
  return `${titles.slice(0, -1).join(", ")} and ${titles[titles.length - 1]}`;
}

export function keywordReply(docs: SearchDoc[], turns: ChatTurn[], index: IndexedDoc[] = buildIndex(docs)): ChatReply {
  const userTurns = turns.filter((t) => t.role === "user");
  const latest = userTurns.at(-1)?.content ?? "";
  const lastAssistant = turns.filter((t) => t.role === "assistant").at(-1)?.content;
  // If we just asked a clarifying question, read the answer together with the original request.
  const text =
    lastAssistant === CLARIFY_QUESTION && userTurns.length >= 2 ? `${userTurns.at(-2)!.content} ${latest}` : latest;

  const { terms, ranked } = rankForms(index, text);
  const bySlug = (slug: string) => docs.find((d) => d.slug === slug);

  if (terms.length === 0) {
    return { reply: CLARIFY_QUESTION, kind: "clarify", forms: [], mode: "keyword" };
  }

  if (ranked.length === 0) {
    const starters = STARTER_SLUGS.map(bySlug).filter((d): d is SearchDoc => !!d);
    return {
      reply:
        "I couldn't find a form in this library that fits that request. These are some of the most widely used templates, or you can browse every form by category.",
      kind: "no_match",
      forms: starters.map(summarize),
      mode: "keyword",
    };
  }

  const top = ranked[0].score;
  const strong = ranked.filter((r) => r.score >= top * 0.4).slice(0, MAX_RESULTS);

  // One broad word that matches a large share of the catalog is too vague to answer well.
  const vague = terms.length === 1 && ranked.length >= 8 && strong.length >= 5;
  if (vague) {
    return {
      reply: `${CLARIFY_QUESTION.replace("Happy to help. ", "Happy to help. To narrow it down: ")}`.replace(
        "To narrow it down: Who",
        "To narrow it down, who",
      ),
      kind: "clarify",
      forms: strong.slice(0, 3).map((r) => summarize(r.doc)),
      mode: "keyword",
    };
  }

  const picks = strong.map((r) => r.doc);
  const [first, ...rest] = picks;
  let reply = `The ${first.title} looks like the best fit.`;
  if (rest.length) reply += ` You may also need the ${listTitles(rest)}.`;
  if (picks.some((d) => d.tags.includes("Liability"))) {
    reply += " These are general templates, so have someone qualified review them for your situation.";
  }
  return { reply, kind: "match", forms: picks.map(summarize), mode: "keyword" };
}

export { CLARIFY_QUESTION };
