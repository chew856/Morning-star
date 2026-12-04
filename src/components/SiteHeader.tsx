import Link from "next/link";
import { siteConfig } from "@/config/site";
import { OrgLogo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  const { organization: org } = siteConfig;
  return (
    <header className="bg-sheet">
      {/* Thin top bar, as on morningstarexchange.ca */}
      <div className="on-dark bg-plum-dark text-center text-xs text-sheet/90 sm:text-[0.8rem]">
        <p className="mx-auto max-w-6xl px-5 py-2 sm:px-8">
          A free resource from {org.shortName}.{" "}
          <a href={org.url} className="font-semibold text-sheet underline decoration-gold underline-offset-4 hover:decoration-sheet">
            Visit our main site
          </a>
        </p>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-3 sm:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-4 no-underline sm:gap-5" aria-label={`${siteConfig.name}, home`}>
          <OrgLogo className="h-[4.5rem] w-auto shrink-0 sm:h-24" priority />
          <span aria-hidden="true" className="hidden h-14 w-px bg-gold sm:block" />
          <span className="max-w-[13rem] font-display text-base font-medium leading-snug text-ink sm:text-lg">
            {siteConfig.name}
          </span>
        </Link>
        <NavLinks />
      </div>
      <div className="h-px bg-rule" />
    </header>
  );
}
