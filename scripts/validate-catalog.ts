/**
 * Validates the whole catalog: unique slugs, known categories / tags /
 * audiences, required fields, well-formed body blocks. Run after adding forms
 * (especially bulk JSON imports):  npm run validate
 */
import { getAllForms } from "../src/lib/catalog";
import { AUDIENCES, CATEGORY_IDS, TAGS, type FormBlock, type FormTemplate } from "../src/lib/catalog/types";

const BLOCK_TYPES = ["heading", "paragraph", "note", "fields", "checkboxes", "list", "table", "signatures"];

function validateBlock(b: FormBlock, where: string, errs: string[]) {
  if (!b || !BLOCK_TYPES.includes((b as { type: string }).type)) {
    errs.push(`${where}: unknown block type ${JSON.stringify((b as { type?: string })?.type)}`);
    return;
  }
  switch (b.type) {
    case "heading":
    case "paragraph":
    case "note":
      if (!b.text?.trim()) errs.push(`${where}: empty text`);
      break;
    case "fields":
      if (!b.fields?.length) errs.push(`${where}: no fields`);
      if (b.columns && ![1, 2, 3].includes(b.columns)) errs.push(`${where}: columns must be 1-3`);
      break;
    case "checkboxes":
      if (!b.options?.length) errs.push(`${where}: no options`);
      break;
    case "list":
      if (!b.items?.length) errs.push(`${where}: no items`);
      break;
    case "table":
      if (!b.columns?.length) errs.push(`${where}: no columns`);
      if (b.columns.length > 8) errs.push(`${where}: more than 8 columns will not print legibly`);
      if (b.widths && b.widths.length !== b.columns.length) errs.push(`${where}: widths length mismatch`);
      if (Array.isArray(b.rows) && b.rows.some((r) => r.length !== b.columns.length))
        errs.push(`${where}: a row has the wrong number of cells`);
      break;
    case "signatures":
      if (!b.signers?.length) errs.push(`${where}: no signers`);
      break;
  }
}

function validateForm(f: FormTemplate, errs: string[]) {
  const id = f.slug || "(missing slug)";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug ?? "")) errs.push(`${id}: slug must be lowercase-kebab-case`);
  for (const key of ["title", "description", "whenToUse", "purpose"] as const) {
    if (!f[key]?.trim()) errs.push(`${id}: missing ${key}`);
  }
  if (!CATEGORY_IDS.includes(f.category)) errs.push(`${id}: unknown category "${f.category}"`);
  if (!f.tags?.length) errs.push(`${id}: needs at least one tag`);
  f.tags?.forEach((t) => !TAGS.includes(t) && errs.push(`${id}: unknown tag "${t}" (add it to TAGS in types.ts)`));
  if (!f.audience?.length) errs.push(`${id}: needs at least one audience`);
  f.audience?.forEach((a) => !AUDIENCES.includes(a) && errs.push(`${id}: unknown audience "${a}"`));
  if (!Array.isArray(f.keywords)) errs.push(`${id}: keywords must be an array`);
  if (!f.body?.length) errs.push(`${id}: empty body`);
  f.body?.forEach((b, i) => validateBlock(b, `${id} body[${i}]`, errs));
  const hasSig = f.body?.some((b) => b.type === "signatures");
  if (hasSig && !f.tags.includes("Signature Required")) errs.push(`${id}: has signature lines but lacks the "Signature Required" tag`);
  if (!hasSig && f.tags?.includes("Signature Required")) errs.push(`${id}: tagged "Signature Required" but has no signatures block`);
}

async function main() {
  const forms = await getAllForms();
  const errs: string[] = [];
  const seen = new Set<string>();
  for (const f of forms) {
    if (seen.has(f.slug)) errs.push(`duplicate slug: ${f.slug}`);
    seen.add(f.slug);
    validateForm(f, errs);
  }
  if (errs.length) {
    console.error(`✗ ${errs.length} problem(s):\n  - ${errs.join("\n  - ")}`);
    process.exit(1);
  }
  console.log(`✓ Catalog OK: ${forms.length} forms`);
}
main();
