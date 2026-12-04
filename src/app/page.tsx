import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getSearchDocs } from "@/lib/catalog";
import { Library } from "@/components/Library";

export default async function HomePage() {
  const docs = await getSearchDocs();
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
        {docs.length} free templates · PDF and editable Word · no sign-up
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-ink sm:text-5xl">
        The paperwork your nonprofit needs, ready to print or edit.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">{siteConfig.tagline}</p>
      <Suspense fallback={<div className="mt-8 h-14 max-w-3xl rounded-[4px] border-2 border-rule bg-sheet" />}>
        <Library docs={docs} />
      </Suspense>
    </div>
  );
}
