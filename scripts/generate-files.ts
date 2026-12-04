/**
 * Generates a PDF and an editable Word (.docx) file for every form in the
 * catalog, written to public/downloads/<slug>.pdf and public/downloads/<slug>.docx.
 *
 *   npm run generate                 # regenerate everything
 *   npm run generate -- <slug> ...   # regenerate specific forms only
 *   npm run generate:if-missing      # only build files that do not exist yet
 *                                    # (runs automatically before `npm run dev`)
 */
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { getAllForms } from "../src/lib/catalog";
import { renderFormDocx } from "../src/lib/render/docx";
import { renderFormPdf } from "../src/lib/render/pdf";

const OUT_DIR = path.join(process.cwd(), "public", "downloads");

async function exists(p: string) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const ifMissing = args.includes("--if-missing");
  const only = args.filter((a) => !a.startsWith("--"));

  await mkdir(OUT_DIR, { recursive: true });
  const forms = (await getAllForms()).filter((f) => only.length === 0 || only.includes(f.slug));
  if (only.length && forms.length !== only.length) {
    const found = new Set(forms.map((f) => f.slug));
    console.error(`Unknown slug(s): ${only.filter((s) => !found.has(s)).join(", ")}`);
    process.exit(1);
  }

  let built = 0;
  const started = Date.now();
  for (const form of forms) {
    const pdfPath = path.join(OUT_DIR, `${form.slug}.pdf`);
    const docxPath = path.join(OUT_DIR, `${form.slug}.docx`);
    if (!ifMissing || !(await exists(pdfPath))) {
      await writeFile(pdfPath, await renderFormPdf(form));
      built++;
    }
    if (!ifMissing || !(await exists(docxPath))) {
      await writeFile(docxPath, await renderFormDocx(form));
      built++;
    }
  }
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(
    built === 0
      ? `Downloads up to date (${forms.length} forms) in public/downloads.`
      : `Generated ${built} file(s) for ${forms.length} form(s) in public/downloads (${secs}s).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
