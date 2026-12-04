import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getSearchDocs } from "@/lib/catalog";
import { Library } from "@/components/Library";

export default async function HomePage() {
  const docs = await getSearchDocs();
  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 sm:pt-10">
      {/* Deep plum panel, after the hero on morningstarexchange.ca */}
      <section className="on-dark rounded-[var(--radius-paper)] bg-plum-dark px-6 py-10 text-sheet sm:px-12 sm:py-14">
        <p className="eyebrow gold-rules text-gold-light">
          {docs.length} free templates
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.15] sm:text-5xl">
          The paperwork your nonprofit needs, ready to print or edit.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-sheet/85">{siteConfig.tagline}</p>
      </section>
      <Suspense fallback={<div className="mt-8 h-14 max-w-3xl rounded-[4px] border-2 border-rule bg-sheet" />}>
        <Library docs={docs} />
      </Suspense>
    </div>
  );
}
