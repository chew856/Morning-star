# Community Nonprofit Resource Library

A free, searchable library of downloadable form templates for nonprofit organizations. Visitors can search or filter 30 professionally written forms (HR, volunteers, waivers, media releases, donations, grants, finance, board governance and program registration), preview each one in full, and download it as a **PDF** or an **editable Word (.docx)** file without signing up or contacting anyone. A chat assistant turns a plain-language description ("I'm running a kids' soccer day and need parents to sign off on injuries and photos") into the right forms, with download buttons.

> These templates are provided for general informational purposes and are not legal advice. Review them with a qualified professional and adapt them to your local laws before use.

Built with Next.js (App Router), TypeScript, Tailwind CSS, `pdf-lib`, `docx` and the Anthropic SDK.

---

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Before the dev server starts, `predev` generates any missing PDF and Word files into `public/downloads/` (about one second).

The site works fully without an API key: the chat assistant uses keyword matching. To use Claude for the assistant, see [Chat assistant and API key](#chat-assistant-and-api-key).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (generates missing download files first) |
| `npm run build` / `npm start` | Production build (regenerates all download files first) and serve |
| `npm run generate` | Regenerate every PDF and Word file in `public/downloads/` |
| `npm run generate -- donation-form` | Regenerate the files for specific forms only |
| `npm run validate` | Check the catalog: unique slugs, known categories/tags/audiences, well-formed form bodies |
| `npm test` | Search, filter and chat-assistant regression checks (includes the six required chat requests) |
| `npm run typecheck` | TypeScript check |

---

## How the project is organized

```
src/
  config/site.ts            Library name, tagline, disclaimer text (rename the site here)
  data/forms/               The catalog: one file per form
    <slug>.ts               A FormTemplate record
    index.ts                List of all forms (display order)
    json/manifest.json      Optional bulk import of forms as JSON
  lib/
    catalog/types.ts        Data model + the closed lists of categories, tags and audiences
    catalog/categories.ts   Category labels, icons and descriptions
    catalog/index.ts        Catalog access layer (the only way the app reads forms)
    search.ts               Search, filters and natural-language ranking (shared by browser and server)
    render/pdf.ts           FormTemplate -> PDF (pdf-lib)
    render/docx.ts          FormTemplate -> Word (docx)
    assistant/              Chat assistant: Claude, keyword fallback, shared types
  app/                      Pages: library (/), form detail (/forms/[slug]), /assistant, /about, /api/chat
  components/               UI components (library, cards, preview, chat panel)
scripts/
  generate-files.ts         Writes public/downloads/<slug>.pdf and .docx
  validate-catalog.ts       Catalog validation
  test-search.ts            Regression checks
```

Every form is plain, serializable data (`FormTemplate` in `src/lib/catalog/types.ts`): slug, title, one-sentence description, a "when to use this" paragraph, category, tags, audience, search keywords, a purpose statement and the form body. The body is a list of typed blocks (`heading`, `paragraph`, `note`, `fields`, `checkboxes`, `list`, `table`, `signatures`). The same record drives the website preview, the PDF, the Word file, search and the chat assistant, so they never drift apart.

---

## Add a new form

1. Copy an existing form, for example `src/data/forms/incident-accident-report.ts`, to `src/data/forms/<your-slug>.ts`. The file name must match `slug` (lowercase, words separated by hyphens).
2. Fill in the fields:
   - `description`: one sentence for cards and search results.
   - `whenToUse`: a short paragraph of guidance.
   - `category`: one of the ids in `CATEGORY_IDS`.
   - `tags`: several values from `TAGS`. Tags cut across categories so filters are useful. Conventions: hiring, onboarding, termination and volunteer forms get **People & Workers**; waivers, incident reports and medical consent get **Liability**; donation, pledge, sponsorship and grant forms get **Funding**; any form with a `signatures` block must have **Signature Required** (validation enforces this).
   - `audience`: values from `AUDIENCES`.
   - `keywords`: plain-language words visitors might type ("hurt", "slipped", "fell"). They power search and the assistant's keyword fallback and are not displayed.
   - `body`: the form itself. Use `[Bracketed Placeholders]` wherever the downloading organization inserts its own details; the preview highlights them.
3. Register it in `src/data/forms/index.ts` (import it and add it to the list).
4. Run `npm run validate`, then `npm run generate -- <your-slug>`, and check the preview at `/forms/<your-slug>`.

To introduce a new tag, audience or category, add it to the lists in `src/lib/catalog/types.ts` (and, for a category, its label and icon in `categories.ts` and `components/CategoryIcon.tsx`). TypeScript then rejects typos everywhere.

### Adding forms in bulk

For many forms at once (for example exported from a spreadsheet or CMS), append `FormTemplate` objects as JSON to the `forms` array in `src/data/forms/json/manifest.json` (or generate that file with a script). They are appended to the catalog automatically. Run `npm run validate` and `npm run generate` afterwards.

### Moving the catalog to a database

All pages, the generator and the assistant read forms only through `src/lib/catalog/index.ts`, which defines:

```ts
export interface CatalogSource {
  listForms(): Promise<FormTemplate[]>;
  getForm(slug: string): Promise<FormTemplate | undefined>;
}
```

Implement it with real queries (Postgres, Supabase, a headless CMS...) storing each `FormTemplate` as a row with a JSON `body` column, and assign it to `source` in that file. No UI code changes. If forms change at runtime rather than at build time, also switch the form pages from `generateStaticParams` to on-demand rendering and either run `npm run generate` after each change or serve the files from a route that calls `renderFormPdf` / `renderFormDocx` directly (both are pure functions of a `FormTemplate`).

---

## Regenerate the downloadable files

```bash
npm run generate              # all forms
npm run generate -- slug-a slug-b   # selected forms
```

Files are written to `public/downloads/<slug>.pdf` and `public/downloads/<slug>.docx` and served at `/downloads/...`. They are build output (git-ignored) and regenerated automatically by `npm run build`, and by `npm run dev` when missing. Every page of every file carries the short disclaimer in its footer, plus page numbers.

The PDF is US Letter with fill-in lines, check boxes, tables and signature blocks. The Word file uses real table cells for fill-in lines and plain ☐ boxes, so it is easy to edit and fill in Word, Google Docs, Pages or LibreOffice.

---

## Chat assistant and API key

The assistant is available from the floating **Ask for a form** button on every page and at `/assistant`. It answers only from the catalog and shows matching forms as cards with download buttons. If the request is vague it asks one short clarifying question, if nothing fits it says so and suggests the closest forms, and it never presents itself as giving legal advice.

**With an API key**, requests go to Claude through the server route `POST /api/chat`. The key stays on the server.

1. Create a key in the Claude Console (https://platform.claude.com) under API keys.
2. Copy `.env.example` to `.env.local` and set:
   ```bash
   ANTHROPIC_API_KEY=sk-ant-...
   # optional: ANTHROPIC_MODEL=claude-opus-5-5
   ```
3. Restart `npm run dev`. On a host such as Vercel, add `ANTHROPIC_API_KEY` as an environment variable in the project settings instead.

Claude receives the catalog's titles, descriptions, categories, tags and audiences, and returns structured JSON whose form slugs are constrained to real catalog entries, so it cannot invent forms. It runs at low effort (this is a quick routing task), with the system prompt cached and server-side refusal fallback enabled.

**Without a key**, or if a Claude request fails or is declined, the assistant falls back to keyword ranking over titles, keywords, tags, descriptions and form text, with a small plain-language synonym map ("kids" also finds youth and guardian forms, "foundation" finds grant forms). The site keeps working either way. Replies in this mode are marked "Matched by keyword search".

Chat messages are not stored by the site. When a key is set, they are sent to Anthropic's API for processing; the About page says so.

---

## Rename the library

Change `name` (and optionally `tagline`, `description`, the disclaimer text and `organization`) in `src/config/site.ts`, then run `npm run generate` so the PDF and Word files pick up the new name.

---

## Branding

The library is branded for **Morning Star Exchange** (https://morningstarexchange.ca), matching its website:

- Logo: `public/brand/morning-star-exchange-logo.png` (light backgrounds) and `morning-star-exchange-logo-light.png` (the plum footer). Both are the Morning Star Exchange logo without the tagline, with a transparent background. The favicon (`src/app/icon.png`, `apple-icon.png`) is the dandelion from the logo.
- Organization name, website and logo paths live in `siteConfig.organization` in `src/config/site.ts`. To use another logo, replace the two PNG files and update `logoSize`.
- Palette (in `src/app/globals.css`): plum `#4F434F` (actions, footer), deep plum `#2F272F` (hero, top bar), the logo's antique gold `#A39A72` (rules, folder tabs; never body text), light grey `#F6F6F6` page with white cards. The PDF and Word files use the same plum and gold.
- Type: Lora (headings) and Montserrat (body), as on the Morning Star site, self-hosted via Fontsource so builds need no font downloads. Navigation, buttons and small labels use uppercase, letter-spaced Montserrat; the gold rules either side of a label echo "— EXCHANGE —" in the logo.

## Design notes

- Form cards are drawn as file folders with a gold category tab. Icons are Phosphor (duotone).
- Text meets WCAG AA contrast. Keyboard accessible (skip link, visible focus, labelled controls, Escape closes the chat panel), works down to 360px wide, respects reduced-motion settings.
