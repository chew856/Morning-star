/**
 * Catalog data model.
 *
 * Every form in the library is a plain, serializable `FormTemplate` object.
 * Nothing in here depends on React, the file system, or a database, so the same
 * records can be rendered on the website, turned into PDF / Word files by the
 * generator script, sent to the chat assistant, or stored as JSON rows in a
 * database later on.
 */

export const CATEGORY_IDS = [
  "staff-hr",
  "volunteers",
  "risk-safety",
  "media",
  "fundraising",
  "grants",
  "finance",
  "governance",
  "programs",
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

/**
 * Cross-cutting tags. Kept as a closed list so filters stay tidy and typos are
 * caught at compile time. Add a new tag here before using it on a form.
 */
export const TAGS = [
  "People & Workers",
  "Signature Required",
  "Liability",
  "Funding",
  "Hiring",
  "Onboarding",
  "Offboarding",
  "Policies & Compliance",
  "Confidentiality",
  "Events",
  "Youth & Minors",
  "Health & Medical",
  "Emergency",
  "Photos & Media",
  "Consent",
  "Donor Relations",
  "Tax Receipts",
  "Recordkeeping",
  "Reporting",
  "Budgeting",
  "Expenses",
  "Approvals",
  "Time Tracking",
  "Ethics",
  "Registration",
  "Partnerships",
] as const;
export type Tag = (typeof TAGS)[number];

export const AUDIENCES = [
  "Staff",
  "Volunteers",
  "Board",
  "Donors",
  "Participants",
  "Parents & Guardians",
  "Sponsors & Partners",
  "Funders",
  "Job Applicants",
  "Administrators",
] as const;
export type Audience = (typeof AUDIENCES)[number];

/* ------------------------------------------------------------------ */
/* Form body blocks                                                    */
/* ------------------------------------------------------------------ */

/** A single fill-in field, rendered as "Label: ________". */
export interface FormField {
  label: string;
  /** Number of writing lines (default 1). Use 2+ for free-text answers. */
  lines?: number;
  /** Optional hint shown in small text after the label, e.g. "(MM/DD/YYYY)". */
  hint?: string;
}

export type FormBlock =
  /** Section heading inside the form. */
  | { type: "heading"; text: string }
  /** Body text: statements, terms, instructions. Supports [Placeholders]. */
  | { type: "paragraph"; text: string }
  /** Small italic instruction / note. */
  | { type: "note"; text: string }
  /** Fill-in fields laid out in 1, 2 or 3 columns. */
  | { type: "fields"; columns?: 1 | 2 | 3; fields: FormField[] }
  /** A set of checkbox options, optionally with a question label. */
  | {
      type: "checkboxes";
      label?: string;
      options: string[];
      /** Lay options out side-by-side instead of one per line. */
      inline?: boolean;
    }
  /** Bulleted or numbered list (terms, rules, steps). */
  | { type: "list"; items: string[]; ordered?: boolean }
  /**
   * A grid for logs and budgets. `rows` is either a number of blank rows or a
   * list of pre-filled rows (use "" for blank cells).
   */
  | {
      type: "table";
      columns: string[];
      rows: number | string[][];
      /** Relative column widths, same length as `columns`. */
      widths?: number[];
    }
  /** Signature lines; each signer gets Signature / Printed name / Date. */
  | { type: "signatures"; signers: string[] };

/* ------------------------------------------------------------------ */
/* Form record                                                         */
/* ------------------------------------------------------------------ */

export interface FormTemplate {
  /** URL-safe unique id, also used as the download file name. */
  slug: string;
  title: string;
  /** One sentence shown on cards and search results. */
  description: string;
  /** Longer "When to use this" guidance paragraph. */
  whenToUse: string;
  category: CategoryId;
  tags: Tag[];
  audience: Audience[];
  /**
   * Extra plain-language search terms and synonyms that visitors might type
   * (e.g. "hurt", "slipped", "fell" for an incident report). Used by search
   * and by the chat assistant's keyword fallback. Not displayed.
   */
  keywords: string[];
  /** Short purpose statement printed at the top of the form itself. */
  purpose: string;
  /** The form itself. */
  body: FormBlock[];
}

export interface Category {
  id: CategoryId;
  label: string;
  /** Name of the lucide-react icon used for this category. */
  icon: string;
  description: string;
}
