/**
 * Renders a FormTemplate to an editable Word (.docx) document with the `docx`
 * package. Fill-in lines are real table cells with bottom borders, and
 * checkboxes are clickable Word content-control checkboxes, so the file is
 * easy to edit and fill on screen as well as print.
 */
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeightRule,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  WidthType,
  type IBorderOptions,
  type ParagraphChild,
} from "docx";
import { siteConfig } from "@/config/site";
import { getCategory } from "@/lib/catalog/categories";
import type { FormBlock, FormField, FormTemplate } from "@/lib/catalog/types";

const FONT = "Calibri";
const INK = "22302F";
const MUTED = "5C6664";
const PRIMARY = "1D5C56";
const ACCENT = "B5562F";
const RULE = "8C918F";
const TINT = "F4EFE6";
const HEADER_FILL = "E6EFED";

// US Letter with 0.75" margins → 7" content width = 10080 twips.
const CONTENT_TWIPS = 10080;

const NONE: IBorderOptions = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const LINE: IBorderOptions = { style: BorderStyle.SINGLE, size: 6, color: RULE };
const INK_LINE: IBorderOptions = { style: BorderStyle.SINGLE, size: 8, color: INK };
const NO_BORDERS = { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE };

const run = (text: string, opts: { bold?: boolean; italics?: boolean; size?: number; color?: string } = {}) =>
  new TextRun({ text, font: FONT, size: opts.size ?? 20, bold: opts.bold, italics: opts.italics, color: opts.color ?? INK });

/**
 * An empty ballot box. A plain character (rather than a Word content control)
 * renders identically in Word, Google Docs, Pages and LibreOffice, and prints well.
 */
const checkbox = () => new TextRun({ text: "\u2610", font: "Segoe UI Symbol", size: 21, color: INK });

function para(children: ParagraphChild[], opts: { after?: number; before?: number; indent?: number; hanging?: number } = {}) {
  return new Paragraph({
    children,
    spacing: { after: opts.after ?? 100, before: opts.before ?? 0, line: 276 },
    indent: opts.indent !== undefined || opts.hanging !== undefined ? { left: opts.indent ?? 0, hanging: opts.hanging } : undefined,
  });
}

/* ------------------------------------------------------------------ */
/* Blocks                                                              */
/* ------------------------------------------------------------------ */

function heading(text: string): Paragraph {
  return new Paragraph({
    children: [run(text, { bold: true, size: 24, color: PRIMARY })],
    spacing: { before: 240, after: 120 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 10, color: PRIMARY, space: 2 } },
  });
}

/** A cell that shows "Label:" with a fill-in line (its bottom border). */
function fieldCell(f: FormField, widthTwips: number): TableCell {
  const label = f.label + (f.hint ? ` ${f.hint}` : "") + ":";
  return new TableCell({
    children: [new Paragraph({ children: [run(label, { bold: true, size: 18 }), run(" ", { size: 18 })], spacing: { before: 140, after: 20 } })],
    width: { size: widthTwips, type: WidthType.DXA },
    borders: { top: NONE, left: NONE, right: NONE, bottom: LINE },
    margins: { left: 40, right: 160 },
  });
}

/** Extra full-width writing lines below a multi-line field. */
function extraLineRows(count: number, n: number, w: number): TableRow[] {
  return Array.from({ length: count }, () =>
    new TableRow({
      height: { value: 400, rule: HeightRule.EXACT },
      children: [
        new TableCell({
          children: [new Paragraph("")],
          columnSpan: n,
          width: { size: w * n, type: WidthType.DXA },
          borders: { top: NONE, left: NONE, right: NONE, bottom: LINE },
        }),
      ],
    }),
  );
}

function fields(block: Extract<FormBlock, { type: "fields" }>): Table[] {
  const cols = block.columns ?? 1;
  const rows: FormField[][] = [];
  let current: FormField[] = [];
  for (const f of block.fields) {
    if ((f.lines ?? 1) > 1 && cols > 1) {
      if (current.length) rows.push(current);
      rows.push([f]);
      current = [];
      continue;
    }
    current.push(f);
    if (current.length === cols) {
      rows.push(current);
      current = [];
    }
  }
  if (current.length) rows.push(current);

  return rows.map((row) => {
    const n = row.length === 1 ? 1 : cols;
    const w = Math.floor(CONTENT_TWIPS / n);
    const cells = row.map((f) => fieldCell(f, w));
    while (cells.length < n) {
      cells.push(new TableCell({ children: [new Paragraph("")], width: { size: w, type: WidthType.DXA }, borders: { top: NONE, bottom: NONE, left: NONE, right: NONE } }));
    }
    const extra = row.length === 1 ? Math.max(0, (row[0].lines ?? 1) - 1) : 0;
    return new Table({
      rows: [new TableRow({ children: cells, cantSplit: true }), ...extraLineRows(extra, n, w)],
      width: { size: CONTENT_TWIPS, type: WidthType.DXA },
      columnWidths: Array(n).fill(w),
      layout: TableLayoutType.FIXED,
      borders: NO_BORDERS,
    });
  });
}

function checkboxes(block: Extract<FormBlock, { type: "checkboxes" }>): Paragraph[] {
  const out: Paragraph[] = [];
  if (block.label) out.push(new Paragraph({ children: [run(block.label, { bold: true, size: 19 })], spacing: { before: 100, after: 60 }, keepNext: true }));
  if (block.inline) {
    const children: ParagraphChild[] = [];
    block.options.forEach((opt, i) => {
      children.push(checkbox(), run(`\u00a0${opt.replace(/ /g, "\u00a0")}`, { size: 19 }));
      if (i < block.options.length - 1) children.push(run("      ", { size: 19 }));
    });
    out.push(para(children, { after: 140 }));
  } else {
    block.options.forEach((opt, i) =>
      out.push(para([checkbox(), run(`  ${opt}`, { size: 19 })], { after: i === block.options.length - 1 ? 140 : 50, indent: 300, hanging: 300 })),
    );
  }
  return out;
}

function list(block: Extract<FormBlock, { type: "list" }>): Paragraph[] {
  return block.items.map((item, i) =>
    para([run(block.ordered ? `${i + 1}.\t` : "•\t", { color: PRIMARY, size: 19 }), run(item, { size: 19 })], {
      after: 70,
      indent: 360,
      hanging: 360,
    }),
  );
}

function table(block: Extract<FormBlock, { type: "table" }>): Table {
  const n = block.columns.length;
  const weights = block.widths && block.widths.length === n ? block.widths : Array(n).fill(1);
  const total = weights.reduce((a, b) => a + b, 0);
  const widths = weights.map((w) => Math.floor((w / total) * CONTENT_TWIPS));
  const borders = { top: LINE, bottom: LINE, left: LINE, right: LINE };

  const header = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: block.columns.map(
      (c, i) =>
        new TableCell({
          children: [new Paragraph({ children: [run(c, { bold: true, size: 17, color: PRIMARY })] })],
          width: { size: widths[i], type: WidthType.DXA },
          shading: { type: ShadingType.CLEAR, fill: HEADER_FILL, color: "auto" },
          borders,
          margins: { top: 60, bottom: 60, left: 80, right: 80 },
        }),
    ),
  });

  const data: string[][] = Array.isArray(block.rows) ? block.rows : Array.from({ length: block.rows }, () => Array(n).fill(""));
  const body = data.map((row) => {
    const isTotal = /^total/i.test((row[0] ?? "").trim());
    return new TableRow({
      cantSplit: true,
      height: { value: 400, rule: HeightRule.ATLEAST },
      children: row.map(
        (cell, i) =>
          new TableCell({
            children: [new Paragraph({ children: [run(cell, { size: 18, bold: isTotal })] })],
            width: { size: widths[i], type: WidthType.DXA },
            borders,
            shading: isTotal ? { type: ShadingType.CLEAR, fill: TINT, color: "auto" } : undefined,
            margins: { top: 40, bottom: 40, left: 80, right: 80 },
          }),
      ),
    });
  });

  return new Table({
    rows: [header, ...body],
    width: { size: CONTENT_TWIPS, type: WidthType.DXA },
    columnWidths: widths,
    layout: TableLayoutType.FIXED,
  });
}

function signatures(signers: string[]): (Paragraph | Table)[] {
  const out: (Paragraph | Table)[] = [];
  const sigW = Math.floor(CONTENT_TWIPS * 0.62);
  const gapW = 400;
  const dateW = CONTENT_TWIPS - sigW - gapW;
  const lineCell = (label: string, w: number, border: IBorderOptions) =>
    new TableCell({
      children: [
        new Paragraph({ children: [run(" ", { size: 18 })], spacing: { before: 420 } }),
      ],
      width: { size: w, type: WidthType.DXA },
      borders: { top: NONE, left: NONE, right: NONE, bottom: border },
    });
  const captionCell = (label: string, w: number) =>
    new TableCell({
      children: [new Paragraph({ children: [run(label, { size: 15, color: MUTED })] })],
      width: { size: w, type: WidthType.DXA },
      borders: { top: NONE, left: NONE, right: NONE, bottom: NONE },
    });
  const spacer = (w: number) =>
    new TableCell({ children: [new Paragraph("")], width: { size: w, type: WidthType.DXA }, borders: { top: NONE, left: NONE, right: NONE, bottom: NONE } });

  for (const signer of signers) {
    out.push(new Paragraph({ children: [run(signer, { bold: true, size: 19, color: PRIMARY })], spacing: { before: 220, after: 0 }, keepNext: true }));
    out.push(
      new Table({
        width: { size: CONTENT_TWIPS, type: WidthType.DXA },
        columnWidths: [sigW, gapW, dateW],
        layout: TableLayoutType.FIXED,
        borders: NO_BORDERS,
        rows: [
          new TableRow({ cantSplit: true, children: [lineCell("Signature", sigW, INK_LINE), spacer(gapW), lineCell("Date", dateW, INK_LINE)] }),
          new TableRow({ cantSplit: true, children: [captionCell("Signature", sigW), spacer(gapW), captionCell("Date", dateW)] }),
          new TableRow({ cantSplit: true, children: [lineCell("Printed name", sigW, INK_LINE), spacer(gapW), spacer(dateW)] }),
          new TableRow({ cantSplit: true, children: [captionCell("Printed name (and title, if applicable)", sigW), spacer(gapW), spacer(dateW)] }),
        ],
      }),
    );
  }
  return out;
}

function renderBlock(block: FormBlock): (Paragraph | Table)[] {
  switch (block.type) {
    case "heading":
      return [heading(block.text)];
    case "paragraph":
      return [para([run(block.text)], { after: 140 })];
    case "note":
      return [para([run(block.text, { italics: true, size: 17, color: MUTED })], { after: 120 })];
    case "fields":
      return [...fields(block), new Paragraph({ children: [], spacing: { after: 60 } })];
    case "checkboxes":
      return checkboxes(block);
    case "list":
      return list(block);
    case "table":
      return [table(block), new Paragraph({ children: [], spacing: { after: 120 } })];
    case "signatures":
      return signatures(block.signers);
  }
}

/* ------------------------------------------------------------------ */
/* Document                                                            */
/* ------------------------------------------------------------------ */

export async function renderFormDocx(form: FormTemplate): Promise<Buffer> {
  const intro: (Paragraph | Table)[] = [
    new Paragraph({
      children: [run("[Organization Name]  |  [Address]  |  [Phone]  |  [Website]", { size: 17, color: MUTED })],
      spacing: { after: 120 },
    }),
    new Paragraph({ children: [run(form.title, { bold: true, size: 40 })], spacing: { after: 60 } }),
    new Paragraph({
      children: [run(getCategory(form.category).label.toUpperCase(), { bold: true, size: 15, color: ACCENT })],
      spacing: { after: 200 },
    }),
    new Paragraph({
      children: [run("Purpose: ", { bold: true, italics: true, size: 19 }), run(form.purpose, { italics: true, size: 19 })],
      shading: { type: ShadingType.CLEAR, fill: TINT, color: "auto" },
      border: { left: { style: BorderStyle.SINGLE, size: 24, color: PRIMARY, space: 8 } },
      spacing: { after: 200, line: 276 },
      indent: { left: 160, right: 80 },
    }),
  ];

  const doc = new Document({
    creator: siteConfig.name,
    title: form.title,
    description: form.description,
    keywords: form.tags.join(", "),
    styles: { default: { document: { run: { font: FONT, size: 20, color: INK } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 },
            margin: { top: 1080, bottom: 1080, left: 1080, right: 1080, header: 500, footer: 500 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [run(form.title, { size: 15, color: MUTED })],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                border: { top: { style: BorderStyle.SINGLE, size: 4, color: RULE, space: 4 } },
                children: [run(siteConfig.disclaimer.short, { italics: true, size: 14, color: MUTED })],
              }),
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  run(`Template: ${siteConfig.name}   |   Page `, { size: 14, color: MUTED }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 14, color: MUTED }),
                  run(" of ", { size: 14, color: MUTED }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: 14, color: MUTED }),
                ],
              }),
            ],
          }),
        },
        children: [...intro, ...form.body.flatMap(renderBlock)],
      },
    ],
  });

  return Packer.toBuffer(doc);
}
