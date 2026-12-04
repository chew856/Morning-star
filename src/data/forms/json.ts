/**
 * Bulk-import hook. Put one JSON file per form in `src/data/forms/json/`
 * (same shape as `FormTemplate`), list it in `json/manifest.json`, and it is
 * included in the catalog. Records are validated by `npm run validate`.
 *
 * This keeps large batches of real forms (exported from a spreadsheet, CMS or
 * another tool) out of hand-written TypeScript.
 */
import type { FormTemplate } from "@/lib/catalog/types";
import manifest from "./json/manifest.json";

export const jsonForms: FormTemplate[] = (manifest.forms as unknown[]).map(
  (f) => f as FormTemplate,
);
