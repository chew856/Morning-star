import type { FormBlock, FormTemplate } from "./types";

/** Flattens one body block into plain text (used for search and previews). */
export function blockToText(block: FormBlock): string {
  switch (block.type) {
    case "heading":
    case "paragraph":
    case "note":
      return block.text;
    case "fields":
      return block.fields.map((f) => [f.label, f.hint].filter(Boolean).join(" ")).join(" · ");
    case "checkboxes":
      return [block.label, ...block.options].filter(Boolean).join(" · ");
    case "list":
      return block.items.join(" ");
    case "table":
      return [
        block.columns.join(" "),
        ...(Array.isArray(block.rows) ? block.rows.map((r) => r.join(" ")) : []),
      ].join(" ");
    case "signatures":
      return block.signers.map((s) => `${s} signature`).join(" ");
  }
}

/** All of a form's body text as one string. */
export function formBodyText(form: FormTemplate): string {
  return [form.purpose, ...form.body.map(blockToText)].join("\n");
}
