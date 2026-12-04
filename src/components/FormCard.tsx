import Link from "next/link";
import { getCategory } from "@/lib/catalog/categories";
import type { FormSummary } from "@/lib/search";
import { CategoryIcon } from "./CategoryIcon";
import { DownloadButtons } from "./DownloadButtons";

/**
 * A form shown as a file folder: manila category tab on top, the sheet below.
 * `compact` is used inside the chat panel.
 */
export function FormCard({
  form,
  compact = false,
  headingLevel = 3,
}: {
  form: FormSummary;
  compact?: boolean;
  headingLevel?: 2 | 3 | 4;
}) {
  const category = getCategory(form.category);
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  const tags = form.tags.filter((t) => t !== "Signature Required");
  const signed = form.tags.includes("Signature Required");
  return (
    <article className="flex h-full flex-col">
      <div className="folder-tab inline-flex max-w-[85%] items-center gap-1.5 self-start px-3 py-1 text-[0.8rem] font-semibold text-ink">
        <CategoryIcon id={form.category} size={16} className="shrink-0 text-pine" />
        <span className="truncate">{category.label}</span>
      </div>
      <div className={`flex flex-1 flex-col rounded-[0_var(--radius-paper)_var(--radius-paper)_var(--radius-paper)] border border-rule-strong bg-sheet ${compact ? "p-4" : "p-5"}`}>
        <H className={`font-display font-semibold text-ink ${compact ? "text-base" : "text-lg"}`}>
          <Link href={`/forms/${form.slug}`} className="underline decoration-rule-strong decoration-1 underline-offset-4 hover:decoration-pine hover:text-pine">
            {form.title}
          </Link>
        </H>
        <p className={`mt-2 text-ink-soft ${compact ? "text-sm" : "text-[0.95rem]"}`}>{form.description}</p>
        {!compact && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
            {tags.slice(0, 4).map((t) => (
              <li key={t} className="rounded-[3px] bg-pine-tint px-2 py-0.5 text-xs font-medium text-pine-dark">
                {t}
              </li>
            ))}
            {signed && (
              <li className="rounded-[3px] border border-rule-strong px-2 py-0.5 text-xs font-medium text-ink-soft">Signature required</li>
            )}
          </ul>
        )}
        <div className="mt-auto pt-4">
          <DownloadButtons slug={form.slug} title={form.title} />
        </div>
      </div>
    </article>
  );
}
