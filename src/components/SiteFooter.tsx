import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-rule bg-sheet">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm text-ink-soft sm:px-8 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl space-y-2">
          <p className="font-display text-base font-semibold text-ink">{siteConfig.name}</p>
          <p>
            <strong className="font-semibold text-ink">Not legal advice.</strong> {siteConfig.disclaimer.short}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 md:flex-col md:items-end">
          <li><Link className="underline-offset-4 hover:text-ink hover:underline" href="/">Browse all forms</Link></li>
          <li><Link className="underline-offset-4 hover:text-ink hover:underline" href="/assistant">Ask the assistant</Link></li>
          <li><Link className="underline-offset-4 hover:text-ink hover:underline" href="/about">About and disclaimer</Link></li>
          <li><Link className="underline-offset-4 hover:text-ink hover:underline" href="/about#privacy">Privacy</Link></li>
        </ul>
      </div>
    </footer>
  );
}
