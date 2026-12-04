import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getAllForms } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/catalog/categories";
import { CategoryIcon } from "@/components/CategoryIcon";

export const metadata: Metadata = { title: "About", description: `About the ${siteConfig.name} and how to use its templates.` };

export default async function AboutPage() {
  const forms = await getAllForms();
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12 sm:px-8">
      <h1 className="text-4xl font-semibold">About the library</h1>
      <p className="mt-5 text-lg leading-relaxed">
        The {siteConfig.name} is a free collection of {forms.length} form templates written for small and mid-sized
        nonprofits: hiring and HR, volunteers, waivers and safety, media releases, donations, grants, finance, board
        governance and program registration. Anyone can search, preview and download them in PDF or editable Word format.
        There is no account, fee or sign-up, and you do not need to contact anyone.
      </p>

      <section
        aria-labelledby="disclaimer-heading"
        className="mt-10 rounded-[4px] border-2 border-ink bg-manila/60 p-6"
      >
        <h2 id="disclaimer-heading" className="font-display text-xl font-semibold">
          Disclaimer
        </h2>
        <p className="mt-2 text-[1.05rem] leading-relaxed">{siteConfig.disclaimer.full}</p>
      </section>

      <section aria-labelledby="how-heading" className="mt-12">
        <h2 id="how-heading" className="font-display text-2xl font-semibold">
          How to use a template
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed marker:font-semibold marker:text-pine">
          <li>Find a form by searching, filtering, or describing what you need to the assistant.</li>
          <li>Read the “When to use this” notes and preview the full form on its page.</li>
          <li>Download the Word file if you want to edit it, or the PDF if you want to print it as is.</li>
          <li>
            Replace every <mark className="bg-manila px-0.5">[bracketed placeholder]</mark> with your organization’s
            details, and remove anything that does not apply.
          </li>
          <li>Have a qualified professional review it, especially waivers, agreements and employment letters.</li>
        </ol>
      </section>

      <section aria-labelledby="cats-heading" className="mt-12">
        <h2 id="cats-heading" className="font-display text-2xl font-semibold">
          What is in the library
        </h2>
        <ul className="mt-4 divide-y divide-rule border-y border-rule">
          {CATEGORIES.map((c) => {
            const n = forms.filter((f) => f.category === c.id).length;
            return (
              <li key={c.id}>
                <Link href={`/?category=${c.id}`} className="flex min-h-14 items-center gap-3 py-3 hover:bg-pine-tint">
                  <CategoryIcon id={c.id} size={22} className="shrink-0 text-pine" />
                  <span className="flex-1">
                    <span className="font-semibold">{c.label}</span>
                    <span className="block text-sm text-ink-soft">{c.description}</span>
                  </span>
                  <span className="font-mono text-sm text-ink-soft">{n} {n === 1 ? "form" : "forms"}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="privacy" className="mt-12">
        <h2 id="privacy" className="font-display text-2xl font-semibold">
          Privacy
        </h2>
        <p className="mt-3 leading-relaxed">
          This site has no accounts, sets no tracking cookies and does not ask for personal information. Search and filters
          run in your browser. If you use the chat assistant, the text you type is sent to our server to find matching
          forms and, when the AI assistant is enabled, to Anthropic’s Claude API for processing. Chat messages are not
          stored by this site. Please do not type personal, medical or financial details into the chat.
        </p>
      </section>
    </div>
  );
}
