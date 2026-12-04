/**
 * Search and filtering over the catalog. Pure functions with no server-only
 * imports, so the same code runs in the browser (instant library search) and
 * on the server (chat assistant keyword fallback).
 */
import { CATEGORIES } from "./catalog/categories";
import type { Audience, CategoryId, Tag } from "./catalog/types";

export interface FormSummary {
  slug: string;
  title: string;
  description: string;
  category: CategoryId;
  tags: Tag[];
  audience: Audience[];
}

export interface SearchDoc extends FormSummary {
  keywords: string[];
  whenToUse: string;
  bodyText: string;
}

export interface Filters {
  query: string;
  /** A form matches if it is in ANY selected category. */
  categories: CategoryId[];
  /** A form must have ALL selected tags. */
  tags: Tag[];
  /** A form matches if it serves ANY selected audience. */
  audiences: Audience[];
}

export const EMPTY_FILTERS: Filters = { query: "", categories: [], tags: [], audiences: [] };

/* ------------------------------------------------------------------ */
/* Text normalisation                                                  */
/* ------------------------------------------------------------------ */

const STOPWORDS = new Set(
  `a an and are as at be been being but by can could do does did for from get got
  has have having he her here hers him his how i if in into is it its just me my
  need needs needed of on or our ours out please she should so some someone something
  that the their them then there these they this those to too up us want wants
  was we were what when where which who whom why will with would you your yours
  form forms template templates document documents doc paper paperwork sheet
  looking find help any also about all am i'm we're they're let's like make
  coming going come go this next week weekend today tomorrow day local
  hello hi hey thanks thank ok okay yes no
  program programs organization organisation nonprofit non-profit`
    .split(/\s+/)
    .filter(Boolean),
);

/** Very small suffix-stripping stemmer; applied identically to queries and documents. */
export function stem(word: string): string {
  let w = word.toLowerCase().replace(/['’]s$/, "");
  if (w.length <= 3) return w;
  const rules: [RegExp, string][] = [
    [/ies$/, "y"],
    [/ments?$/, ""],
    [/ings?$/, ""],
    [/ers$/, "er"],
    [/(ss)es$/, "$1"],
    [/([^s])s$/, "$1"],
    [/ed$/, ""],
  ];
  for (const [re, rep] of rules) {
    if (re.test(w)) {
      const next = w.replace(re, rep);
      if (next.length >= 3) w = next;
      break;
    }
  }
  return w;
}

export function tokenize(text: string, { keepStopwords = false } = {}): string[] {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9$]+/)
    .filter((t) => t.length > 1 && (keepStopwords || !STOPWORDS.has(t)))
    .map(stem);
}

/* ------------------------------------------------------------------ */
/* Index                                                               */
/* ------------------------------------------------------------------ */

const FIELD_WEIGHTS = {
  title: 8,
  keywords: 5,
  tags: 4,
  category: 3,
  description: 3,
  audience: 2,
  whenToUse: 1.2,
  body: 0.6,
} as const;
type Field = keyof typeof FIELD_WEIGHTS;

export interface IndexedDoc {
  doc: SearchDoc;
  fields: Record<Field, Set<string>>;
}

const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

export function buildIndex(docs: SearchDoc[]): IndexedDoc[] {
  return docs.map((doc) => ({
    doc,
    fields: {
      title: new Set(tokenize(doc.title)),
      keywords: new Set(tokenize(doc.keywords.join(" "))),
      tags: new Set(tokenize(doc.tags.join(" "))),
      category: new Set(tokenize(categoryLabel(doc.category))),
      description: new Set(tokenize(doc.description)),
      audience: new Set(tokenize(doc.audience.join(" "))),
      whenToUse: new Set(tokenize(doc.whenToUse)),
      body: new Set(tokenize(doc.bodyText)),
    },
  }));
}

/** Best field weight at which `term` matches the doc (exact, else prefix). 0 if no match. */
function termScore(entry: IndexedDoc, term: string): number {
  let best = 0;
  for (const field of Object.keys(FIELD_WEIGHTS) as Field[]) {
    const weight = FIELD_WEIGHTS[field];
    if (weight <= best) continue;
    const words = entry.fields[field];
    if (words.has(term)) {
      best = weight;
      continue;
    }
    // Prefix match ("sponsor" → "sponsorship", "reimburs" → "reimbursement").
    if (term.length >= 4) {
      for (const w of words) {
        if (w.startsWith(term) || (w.length >= 5 && term.startsWith(w))) {
          best = Math.max(best, weight * 0.85);
          break;
        }
      }
    }
  }
  return best;
}

/* ------------------------------------------------------------------ */
/* Library search: every query word must match; filters narrow.       */
/* ------------------------------------------------------------------ */

export function matchesFilters(doc: FormSummary, f: Filters): boolean {
  if (f.categories.length && !f.categories.includes(doc.category)) return false;
  if (f.tags.length && !f.tags.every((t) => doc.tags.includes(t))) return false;
  if (f.audiences.length && !f.audiences.some((a) => doc.audience.includes(a))) return false;
  return true;
}

export function searchForms(index: IndexedDoc[], filters: Filters): SearchDoc[] {
  const terms = tokenize(filters.query);
  // A query made only of stop words ("form", "the") behaves like no query.
  const results: { doc: SearchDoc; score: number; order: number }[] = [];
  index.forEach((entry, order) => {
    if (!matchesFilters(entry.doc, filters)) return;
    if (terms.length === 0) {
      results.push({ doc: entry.doc, score: 0, order });
      return;
    }
    let score = 0;
    for (const t of terms) {
      const s = termScore(entry, t);
      if (s === 0) return; // AND semantics for the search bar
      score += s;
    }
    results.push({ doc: entry.doc, score, order });
  });
  return results
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map((r) => r.doc);
}

/* ------------------------------------------------------------------ */
/* Natural-language ranking (chat fallback): any word may match.      */
/* ------------------------------------------------------------------ */

/**
 * Plain-language concepts that map everyday phrasing onto catalog vocabulary.
 * Applied to chat requests only, so "kids" finds minor/youth forms and
 * "hire" finds hiring forms.
 */
const CONCEPTS: Record<string, string[]> = {
  kid: ["youth", "minor", "parent", "guardian"],
  child: ["youth", "minor", "parent", "guardian"],
  children: ["youth", "minor", "parent", "guardian"],
  parent: ["guardian", "minor"],
  soccer: ["activity", "risk", "waiver", "event"],
  sport: ["activity", "risk", "waiver"],
  camp: ["registration", "youth", "risk", "medical"],
  trip: ["risk", "waiver", "medical"],
  injury: ["incident", "accident", "waiver"],
  injuries: ["incident", "accident", "waiver"],
  injured: ["incident", "accident"],
  sign: ["signature", "consent"],
  photo: ["media", "release"],
  picture: ["photo", "media", "release"],
  video: ["media", "release"],
  hire: ["hiring", "applicant", "application", "candidate"],
  hiring: ["applicant", "application", "candidate"],
  employee: ["staff"],
  fire: ["termination"],
  fired: ["termination"],
  quit: ["exit", "resign"],
  resign: ["exit", "termination"],
  money: ["funding", "budget", "donation"],
  foundation: ["grant", "funder"],
  funder: ["grant"],
  gift: ["donation", "donor"],
  donate: ["donation", "donor"],
  sponsor: ["sponsorship", "partner"],
  business: ["sponsor", "partner"],
  company: ["sponsor", "partner"],
  receipt: ["tax", "acknowledgment"],
  board: ["governance", "director"],
  recruitment: ["application", "recruit"],
  recruit: ["application"],
  reimburse: ["reimbursement", "expense"],
  buy: ["purchase"],
  sick: ["medical", "health"],
  allergy: ["medical", "allergies"],
};

export interface RankedForm {
  doc: SearchDoc;
  score: number;
}

/** Scores every form against free text; returns matches best-first. */
export function rankForms(index: IndexedDoc[], text: string): { terms: string[]; ranked: RankedForm[] } {
  const base = tokenize(text);
  const expanded = new Map<string, number>(); // term -> weight multiplier
  for (const t of base) {
    expanded.set(t, 1);
  }
  for (const t of base) {
    for (const extra of CONCEPTS[t] ?? []) {
      const s = stem(extra);
      if (!expanded.has(s)) expanded.set(s, 0.5);
    }
  }
  if (base.length === 0) return { terms: [], ranked: [] };

  // Rarer terms matter more (a word that matches every form tells us little).
  const df = new Map<string, number>();
  for (const term of expanded.keys()) {
    // Only count strong matches (title, keywords, tags, category, description).
    df.set(term, index.filter((e) => termScore(e, term) >= FIELD_WEIGHTS.description).length);
  }
  const n = index.length;

  const ranked = index
    .map((entry) => {
      let score = 0;
      for (const [term, mult] of expanded) {
        const s = termScore(entry, term);
        if (s === 0) continue;
        const idf = Math.log(1 + n / (df.get(term) || 1));
        score += s * mult * idf;
      }
      return { doc: entry.doc, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  return { terms: base, ranked };
}

/* ------------------------------------------------------------------ */
/* URL <-> filter state                                                */
/* ------------------------------------------------------------------ */

export function filtersToParams(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.query.trim()) p.set("q", f.query.trim());
  f.categories.forEach((c) => p.append("category", c));
  f.tags.forEach((t) => p.append("tag", t));
  f.audiences.forEach((a) => p.append("audience", a));
  return p;
}

export function paramsToFilters(p: URLSearchParams | Record<string, string | string[] | undefined>): Filters {
  const getAll = (k: string): string[] => {
    if (p instanceof URLSearchParams) return p.getAll(k);
    const v = p[k];
    return v === undefined ? [] : Array.isArray(v) ? v : [v];
  };
  return {
    query: getAll("q")[0] ?? "",
    categories: getAll("category") as CategoryId[],
    tags: getAll("tag") as Tag[],
    audiences: getAll("audience") as Audience[],
  };
}
