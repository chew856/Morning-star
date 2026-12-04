import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LogoMark } from "./Logo";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <LogoMark className="h-9 w-9 shrink-0" />
          <span className="font-display text-lg font-semibold leading-tight text-ink sm:text-xl">{siteConfig.name}</span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
