/**
 * Catalog access layer.
 *
 * The rest of the app ONLY reads forms through these async functions. Today
 * they read the static files in `src/data/forms`; to move the catalog into a
 * database, implement `CatalogSource` with real queries (e.g. Postgres,
 * Supabase, a headless CMS) and swap `source` below. No UI code changes.
 */
import { staticForms } from "@/data/forms";
import { CATEGORIES } from "./categories";
import { formBodyText } from "./text";
import type { FormTemplate, Tag } from "./types";
import type { FormSummary, SearchDoc } from "../search";

export interface CatalogSource {
  listForms(): Promise<FormTemplate[]>;
  getForm(slug: string): Promise<FormTemplate | undefined>;
}

const staticSource: CatalogSource = {
  async listForms() {
    return staticForms;
  },
  async getForm(slug) {
    return staticForms.find((f) => f.slug === slug);
  },
};

const source: CatalogSource = staticSource;

export async function getAllForms(): Promise<FormTemplate[]> {
  return source.listForms();
}

export async function getFormBySlug(slug: string): Promise<FormTemplate | undefined> {
  return source.getForm(slug);
}

/** Forms sharing the most tags (then same category) with the given form. */
export async function getRelatedForms(form: FormTemplate, limit = 4): Promise<FormTemplate[]> {
  const all = await getAllForms();
  // "Signature Required" is too generic to signal relatedness on its own.
  const meaningful: Tag[] = form.tags.filter((t) => t !== "Signature Required");
  return all
    .filter((f) => f.slug !== form.slug)
    .map((f) => {
      const shared = f.tags.filter((t) => meaningful.includes(t)).length;
      const score = shared * 2 + (f.category === form.category ? 1.5 : 0);
      return { f, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.f);
}

export function toSummary(form: FormTemplate): FormSummary {
  return {
    slug: form.slug,
    title: form.title,
    description: form.description,
    category: form.category,
    tags: form.tags,
    audience: form.audience,
  };
}

/** Lightweight search documents (no structured body) for client-side search. */
export async function getSearchDocs(): Promise<SearchDoc[]> {
  const forms = await getAllForms();
  return forms.map((f) => ({
    ...toSummary(f),
    keywords: f.keywords,
    whenToUse: f.whenToUse,
    bodyText: formBodyText(f),
  }));
}

export { CATEGORIES };
