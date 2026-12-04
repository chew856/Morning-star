/**
 * Renders a FormTemplate to a print-ready, US Letter PDF using pdf-lib.
 * Pure function: FormTemplate in, PDF bytes out (no file system access).
 */
import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb, type RGB } from "pdf-lib";
import { siteConfig } from "@/config/site";
import { getCategory } from "@/lib/catalog/categories";
import type { FormBlock, FormTemplate } from "@/lib/catalog/types";

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN_X = 54;
const MARGIN_TOP = 54;
const MARGIN_BOTTOM = 66; // room for the footer
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const INK = rgb(0.122, 0.106, 0.122); // #1F1B1F
const MUTED = rgb(0.353, 0.322, 0.353); // #5A525A
const PRIMARY = rgb(0.310, 0.263, 0.310); // #4F434F plum
const GOLD = rgb(0.639, 0.604, 0.447); // #A39A72 logo gold
const RULE = rgb(0.561, 0.529, 0.561); // #8F878F
const TINT = rgb(0.949, 0.937, 0.894); // #F2EFE4 gold tint
const HEADER_FILL = rgb(0.929, 0.910, 0.929); // #EDE8ED plum tint

interface Fonts {
  regular: PDFFont;
  bold: PDFFont;
  italic: PDFFont;
}

/** Replace characters the standard (WinAnsi) fonts cannot encode. */
function sanitize(text: string): string {
  return text
    .replace(/[☐☑☒]/g, "[ ]")
    .replace(/[✓✔]/g, "x")
    .replace(/→/g, "->")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/[   ]/g, " ")
    .replace(/[^\x00-\xff–—‘’“”•…€™]/g, "?");
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const out: string[] = [];
  for (const para of sanitize(text).split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    let line = "";
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        line = candidate;
      } else {
        if (line) out.push(line);
        // Hard-break very long single words.
        let w = word;
        while (font.widthOfTextAtSize(w, size) > maxWidth && w.length > 1) {
          let i = w.length - 1;
          while (i > 1 && font.widthOfTextAtSize(w.slice(0, i), size) > maxWidth) i--;
          out.push(w.slice(0, i));
          w = w.slice(i);
        }
        line = w;
      }
    }
    out.push(line);
  }
  return out;
}

class Layout {
  doc: PDFDocument;
  fonts: Fonts;
  form: FormTemplate;
  page!: PDFPage;
  y = 0;
  pages: PDFPage[] = [];

  constructor(doc: PDFDocument, fonts: Fonts, form: FormTemplate) {
    this.doc = doc;
    this.fonts = fonts;
    this.form = form;
  }

  newPage() {
    this.page = this.doc.addPage([PAGE_W, PAGE_H]);
    this.pages.push(this.page);
    this.y = PAGE_H - MARGIN_TOP;
    if (this.pages.length > 1) {
      // Running header on continuation pages.
      this.text(sanitize(this.form.title), MARGIN_X, this.y, 8.5, this.fonts.bold, MUTED);
      this.text("[Organization Name]", PAGE_W - MARGIN_X - this.fonts.regular.widthOfTextAtSize("[Organization Name]", 8.5), this.y, 8.5, this.fonts.regular, MUTED);
      this.y -= 8;
      this.hline(MARGIN_X, PAGE_W - MARGIN_X, this.y, 0.5, RULE);
      this.y -= 18;
    }
  }

  /** Make sure `height` points fit on the current page, else start a new one. */
  ensure(height: number) {
    if (this.y - height < MARGIN_BOTTOM) this.newPage();
  }

  text(t: string, x: number, y: number, size: number, font: PDFFont, color: RGB = INK) {
    this.page.drawText(sanitize(t), { x, y, size, font, color });
  }

  hline(x1: number, x2: number, y: number, thickness = 0.6, color: RGB = RULE) {
    this.page.drawLine({ start: { x: x1, y }, end: { x: x2, y }, thickness, color });
  }

  box(x: number, y: number, size = 8.5) {
    this.page.drawRectangle({ x, y, width: size, height: size, borderColor: INK, borderWidth: 0.7 });
  }

  /** Wrapped paragraph; returns nothing, advances y. */
  paragraph(t: string, opts: { size?: number; font?: PDFFont; color?: RGB; indent?: number; gap?: number } = {}) {
    const size = opts.size ?? 9.8;
    const font = opts.font ?? this.fonts.regular;
    const indent = opts.indent ?? 0;
    const lh = size * 1.38;
    const lines = wrap(t, font, size, CONTENT_W - indent);
    for (const line of lines) {
      this.ensure(lh);
      this.text(line, MARGIN_X + indent, this.y - size, size, font, opts.color ?? INK);
      this.y -= lh;
    }
    this.y -= opts.gap ?? 6;
  }
}

/* ------------------------------------------------------------------ */
/* Block renderers                                                     */
/* ------------------------------------------------------------------ */

function renderHeading(L: Layout, text: string) {
  L.ensure(48); // keep heading with at least a little following content
  L.y -= 8;
  L.text(text, MARGIN_X, L.y - 12, 12, L.fonts.bold, PRIMARY);
  L.y -= 17;
  L.hline(MARGIN_X, PAGE_W - MARGIN_X, L.y, 1, PRIMARY);
  L.y -= 10;
}

function renderFields(L: Layout, block: Extract<FormBlock, { type: "fields" }>) {
  const cols = block.columns ?? 1;
  const gap = 16;
  const colW = (CONTENT_W - gap * (cols - 1)) / cols;
  const size = 9.2;
  const rowH = 24;

  // Multi-line fields always take a full row.
  const rows: (typeof block.fields)[] = [];
  let current: typeof block.fields = [];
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

  for (const row of rows) {
    const full = row.length === 1 && ((row[0].lines ?? 1) > 1 || cols === 1);
    const width = full ? CONTENT_W : colW;
    // Compute height needed for this row (label wraps when long).
    const layouts = row.map((f) => {
      const label = sanitize(f.label + (f.hint ? ` ${f.hint}` : "")) + ":";
      const labelW = L.fonts.bold.widthOfTextAtSize(label, size);
      const inline = labelW < width - 70;
      const labelLines = inline ? [label] : wrap(label, L.fonts.bold, size, width);
      const extra = (f.lines ?? 1) - 1;
      const height = (inline ? rowH : labelLines.length * 12 + rowH - 4) + extra * rowH;
      return { f, label, labelW, inline, labelLines, extra, height };
    });
    // Keep a row visually consistent: if any label must wrap, stack them all.
    if (layouts.some((l) => !l.inline)) {
      for (const l of layouts) {
        if (!l.inline) continue;
        l.inline = false;
        l.labelLines = [l.label];
        l.height = 12 + rowH - 4 + l.extra * rowH;
      }
    }
    const rowHeight = Math.max(...layouts.map((l) => l.height));
    L.ensure(rowHeight);
    layouts.forEach((l, i) => {
      const x = MARGIN_X + i * (colW + gap);
      let y = L.y;
      if (l.inline) {
        const baseline = y - rowH + 6;
        L.text(l.label, x, baseline + 2, size, L.fonts.bold, INK);
        L.hline(x + l.labelW + 4, x + width, baseline);
        y -= rowH;
      } else {
        for (const ll of l.labelLines) {
          L.text(ll, x, y - size - 2, size, L.fonts.bold, INK);
          y -= 12;
        }
        y -= rowH - 4;
        L.hline(x, x + width, y + 6);
      }
      for (let k = 0; k < l.extra; k++) {
        y -= rowH;
        L.hline(x, x + width, y + 6);
      }
    });
    L.y -= rowHeight;
  }
  L.y -= 4;
}

function renderCheckboxes(L: Layout, block: Extract<FormBlock, { type: "checkboxes" }>) {
  const size = 9.4;
  const lh = 15;
  if (block.label) {
    L.ensure(lh * 2);
    L.paragraph(block.label, { font: L.fonts.bold, size, gap: 2 });
  }
  if (block.inline) {
    let x = MARGIN_X;
    L.ensure(lh);
    for (const opt of block.options) {
      const w = 13 + L.fonts.regular.widthOfTextAtSize(sanitize(opt), size) + 16;
      if (x + w > PAGE_W - MARGIN_X && x > MARGIN_X) {
        L.y -= lh;
        L.ensure(lh);
        x = MARGIN_X;
      }
      L.box(x, L.y - size, 8.5);
      L.text(opt, x + 13, L.y - size + 0.5, size, L.fonts.regular);
      x += w;
    }
    L.y -= lh + 4;
  } else {
    for (const opt of block.options) {
      const lines = wrap(opt, L.fonts.regular, size, CONTENT_W - 16);
      L.ensure(lines.length * 13 + 2);
      L.box(MARGIN_X + 1, L.y - size, 8.5);
      lines.forEach((line, i) => L.text(line, MARGIN_X + 16, L.y - size + 0.5 - i * 13, size, L.fonts.regular));
      L.y -= lines.length * 13 + 3;
    }
    L.y -= 4;
  }
}

function renderList(L: Layout, block: Extract<FormBlock, { type: "list" }>) {
  const size = 9.6;
  const lh = 13.2;
  block.items.forEach((item, idx) => {
    const marker = block.ordered ? `${idx + 1}.` : "•";
    const lines = wrap(item, L.fonts.regular, size, CONTENT_W - 18);
    lines.forEach((line, i) => {
      L.ensure(lh);
      if (i === 0) L.text(marker, MARGIN_X + 2, L.y - size, size, L.fonts.regular, PRIMARY);
      L.text(line, MARGIN_X + 18, L.y - size, size, L.fonts.regular);
      L.y -= lh;
    });
    L.y -= 2.5;
  });
  L.y -= 4;
}

function renderTable(L: Layout, block: Extract<FormBlock, { type: "table" }>) {
  const n = block.columns.length;
  const weights = block.widths && block.widths.length === n ? block.widths : Array(n).fill(1);
  const total = weights.reduce((a, b) => a + b, 0);
  const widths = weights.map((w) => (w / total) * CONTENT_W);
  const xs = widths.map((_, i) => MARGIN_X + widths.slice(0, i).reduce((a, b) => a + b, 0));
  const pad = 4;
  const headSize = 8.2;
  const cellSize = 8.8;

  const headLines = block.columns.map((c, i) => wrap(c, L.fonts.bold, headSize, widths[i] - pad * 2));
  const headH = Math.max(...headLines.map((l) => l.length)) * 10 + pad * 2;

  const drawHeader = () => {
    L.page.drawRectangle({ x: MARGIN_X, y: L.y - headH, width: CONTENT_W, height: headH, color: HEADER_FILL, borderColor: RULE, borderWidth: 0.6 });
    headLines.forEach((lines, i) => {
      lines.forEach((line, k) => L.text(line, xs[i] + pad, L.y - pad - headSize - k * 10, headSize, L.fonts.bold, PRIMARY));
      if (i > 0) L.page.drawLine({ start: { x: xs[i], y: L.y }, end: { x: xs[i], y: L.y - headH }, thickness: 0.6, color: RULE });
    });
    L.y -= headH;
  };

  const rows: string[][] = Array.isArray(block.rows) ? block.rows : Array.from({ length: block.rows }, () => Array(n).fill(""));
  L.ensure(headH + 20);
  drawHeader();
  for (const row of rows) {
    const isTotal = /^total/i.test((row[0] ?? "").trim());
    const font = isTotal ? L.fonts.bold : L.fonts.regular;
    const cellLines = row.map((c, i) => (c ? wrap(c, font, cellSize, widths[i] - pad * 2) : []));
    const h = Math.max(20, Math.max(0, ...cellLines.map((l) => l.length)) * 11 + pad * 2);
    if (L.y - h < MARGIN_BOTTOM) {
      L.newPage();
      drawHeader();
    }
    L.page.drawRectangle({ x: MARGIN_X, y: L.y - h, width: CONTENT_W, height: h, borderColor: RULE, borderWidth: 0.6, color: isTotal ? TINT : undefined });
    cellLines.forEach((lines, i) => {
      lines.forEach((line, k) => L.text(line, xs[i] + pad, L.y - pad - cellSize - k * 11, cellSize, font));
      if (i > 0) L.page.drawLine({ start: { x: xs[i], y: L.y }, end: { x: xs[i], y: L.y - h }, thickness: 0.6, color: RULE });
    });
    L.y -= h;
  }
  L.y -= 12;
}

function renderSignatures(L: Layout, signers: string[]) {
  for (const signer of signers) {
    const h = 72;
    L.ensure(h);
    L.y -= 8;
    L.text(signer, MARGIN_X, L.y - 9, 9.4, L.fonts.bold, PRIMARY);
    L.y -= 32;
    const sigEnd = MARGIN_X + CONTENT_W * 0.64;
    L.hline(MARGIN_X, sigEnd, L.y, 0.8, INK);
    L.hline(sigEnd + 20, PAGE_W - MARGIN_X, L.y, 0.8, INK);
    L.text("Signature", MARGIN_X, L.y - 10, 7.8, L.fonts.regular, MUTED);
    L.text("Date", sigEnd + 20, L.y - 10, 7.8, L.fonts.regular, MUTED);
    L.y -= 26;
    L.hline(MARGIN_X, sigEnd, L.y, 0.8, INK);
    L.text("Printed name (and title, if applicable)", MARGIN_X, L.y - 10, 7.8, L.fonts.regular, MUTED);
    L.y -= 18;
  }
  L.y -= 4;
}

function renderBlock(L: Layout, block: FormBlock) {
  switch (block.type) {
    case "heading":
      return renderHeading(L, block.text);
    case "paragraph":
      return L.paragraph(block.text);
    case "note":
      return L.paragraph(block.text, { font: L.fonts.italic, size: 8.8, color: MUTED });
    case "fields":
      return renderFields(L, block);
    case "checkboxes":
      return renderCheckboxes(L, block);
    case "list":
      return renderList(L, block);
    case "table":
      return renderTable(L, block);
    case "signatures":
      return renderSignatures(L, block.signers);
  }
}

/* ------------------------------------------------------------------ */
/* Document                                                            */
/* ------------------------------------------------------------------ */

export async function renderFormPdf(form: FormTemplate): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(form.title);
  doc.setAuthor(siteConfig.name);
  doc.setSubject(form.description);
  doc.setKeywords(form.tags);
  doc.setCreator(siteConfig.name);
  doc.setProducer(siteConfig.name);

  const fonts: Fonts = {
    regular: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
    italic: await doc.embedFont(StandardFonts.HelveticaOblique),
  };
  const L = new Layout(doc, fonts, form);
  L.newPage();

  // Title block
  L.page.drawRectangle({ x: 0, y: PAGE_H - 10, width: PAGE_W, height: 10, color: PRIMARY });
  L.page.drawRectangle({ x: 0, y: PAGE_H - 13, width: PAGE_W, height: 3, color: GOLD });
  L.text("[Organization Name]  |  [Address]  |  [Phone]  |  [Website]", MARGIN_X, L.y - 6, 8.5, fonts.regular, MUTED);
  L.y -= 18;
  for (const line of wrap(form.title, fonts.bold, 20, CONTENT_W)) {
    L.text(line, MARGIN_X, L.y - 20, 20, fonts.bold, INK);
    L.y -= 25;
  }
  L.text(getCategory(form.category).label.toUpperCase(), MARGIN_X, L.y - 8, 7.5, fonts.bold, PRIMARY);
  L.y -= 18;

  // Purpose statement in a tinted panel
  const purposeLines = wrap(`Purpose: ${form.purpose}`, fonts.italic, 9.4, CONTENT_W - 20);
  const ph = purposeLines.length * 13 + 14;
  L.page.drawRectangle({ x: MARGIN_X, y: L.y - ph, width: CONTENT_W, height: ph, color: TINT });
  L.page.drawRectangle({ x: MARGIN_X, y: L.y - ph, width: 3, height: ph, color: PRIMARY });
  purposeLines.forEach((line, i) => L.text(line, MARGIN_X + 12, L.y - 16 - i * 13, 9.4, fonts.italic, INK));
  L.y -= ph + 10;

  for (const block of form.body) renderBlock(L, block);

  // Footer with disclaimer and page numbers on every page
  const total = L.pages.length;
  const footerLines = wrap(siteConfig.disclaimer.short, fonts.italic, 7.2, CONTENT_W - 70);
  L.pages.forEach((p, i) => {
    p.drawLine({ start: { x: MARGIN_X, y: 50 }, end: { x: PAGE_W - MARGIN_X, y: 50 }, thickness: 0.5, color: RULE });
    footerLines.forEach((line, k) =>
      p.drawText(line, { x: MARGIN_X, y: 40 - k * 9, size: 7.2, font: fonts.italic, color: MUTED }),
    );
    const pn = `Page ${i + 1} of ${total}`;
    p.drawText(pn, { x: PAGE_W - MARGIN_X - fonts.regular.widthOfTextAtSize(pn, 7.5), y: 40, size: 7.5, font: fonts.regular, color: MUTED });
    const src = sanitize(`Template: ${siteConfig.name}`);
    p.drawText(src, { x: PAGE_W - MARGIN_X - fonts.regular.widthOfTextAtSize(src, 6.8), y: 22, size: 6.8, font: fonts.regular, color: MUTED });
  });

  return doc.save();
}
