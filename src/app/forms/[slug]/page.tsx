import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { getAllForms, getFormBySlug, getRelatedForms, toSummary } from "@/lib/catalog";
import { getCategory } from "@/lib/catalog/categories";
import { siteConfig } from "@/config/site";
import { CategoryIcon } from "@/components/CategoryIcon";
import { DownloadButtons } from "@/components/DownloadButtons";
import { FormCard } from "@/components/FormCard";
import { FormPreview } from "@/components/FormPreview";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllForms()).map((f) => ({ slug: f.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const form = await getFormBySlug((await params).slug);
  if (!form) return {};
  return { title: form.title, description: form.description };
}

export default async function FormPage({ params }: Props) {
  const form = await getFormBySlug((await params).slug);
  if (!form) notFound();
  const category = getCategory(form.category);
  const related = await getRelatedForms(form, 4);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-pine underline-offset-4 hover:underline">
          <ArrowLeftIcon size={16} aria-hidden="true" /> All forms
        </Link>
        <span className="mx-2 text-ink-soft" aria-hidden="true">/</span>
        <Link
          href={`/?category=${category.id}`}
          className="font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
        >
          {category.label}
        </Link>
      </nav>

      <header className="mt-4 max-w-3xl">
        <p className="folder-tab inline-flex items-center gap-1.5 px-3 py-1 text-sm font-semibold">
          <CategoryIcon id={form.category} size={17} className="text-pine" />
          {category.label}
        </p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{form.title}</h1>
        <p className="mt-3 text-lg text-ink-soft">{form.description}</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <div className="order-2 min-w-0 lg:order-1">
          <h2 className="mb-4 font-display text-xl font-semibold">Preview</h2>
          <FormPreview form={form} />
          <p className="mt-3 text-sm text-ink-soft">
            Highlighted <mark className="bg-manila px-0.5 text-ink">[placeholders]</mark> are where your organization adds
            its own details. The Word file is fully editable.
          </p>
        </div>

        <aside className="order-1 min-w-0 lg:order-2">
          <div className="space-y-8 lg:sticky lg:top-6">
            <section aria-labelledby="download-heading" className="rounded-[4px] border border-rule-strong bg-sheet p-5">
              <h2 id="download-heading" className="font-display text-lg font-semibold">
                Download this form
              </h2>
              <p className="mt-1 mb-4 text-sm text-ink-soft">Free to use and adapt. Print the PDF or edit the Word file.</p>
              <DownloadButtons slug={form.slug} title={form.title} size="lg" />
            </section>

            <section aria-labelledby="when-heading">
              <h2 id="when-heading" className="font-display text-lg font-semibold">
                When to use this
              </h2>
              <p className="mt-2 text-[0.96rem] leading-relaxed">{form.whenToUse}</p>
            </section>

            <section aria-labelledby="details-heading" className="text-sm">
              <h2 id="details-heading" className="sr-only">
                Details
              </h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-semibold">Tags</dt>
                  <dd className="mt-1.5">
                    <ul className="flex flex-wrap gap-1.5">
                      {form.tags.map((t) => (
                        <li key={t}>
                          <Link
                            href={`/?tag=${encodeURIComponent(t)}`}
                            className="inline-flex min-h-8 items-center rounded-[3px] bg-pine-tint px-2 text-xs font-medium text-pine-dark hover:bg-manila"
                          >
                            {t}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">For</dt>
                  <dd className="mt-1 text-ink-soft">{form.audience.join(", ")}</dd>
                </div>
              </dl>
            </section>

            <p className="border-t border-rule pt-4 text-xs text-ink-soft">
              <strong className="text-ink">Not legal advice.</strong> {siteConfig.disclaimer.short}
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-rule pt-10">
          <h2 id="related-heading" className="font-display text-2xl font-semibold">
            Related forms
          </h2>
          <p className="mt-1 text-ink-soft">Forms that share tags with this one.</p>
          <ul className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <FormCard form={toSummary(r)} compact />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
