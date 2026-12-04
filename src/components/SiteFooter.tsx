import Link from "next/link";
import { siteConfig } from "@/config/site";
import { OrgLogo } from "./Logo";

const linkClass = "underline-offset-4 decoration-gold hover:text-sheet hover:underline";

export function SiteFooter() {
  const { organization: org } = siteConfig;
  return (
    <footer className="on-dark mt-20 bg-plum text-sheet/85">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-sm sm:px-8 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-12">
        <a href={org.url} className="block w-fit" aria-label={`${org.shortName} website`}>
          <OrgLogo variant="dark-bg" className="h-24 w-auto" />
        </a>
        <div className="max-w-xl space-y-2">
          <p className="font-display text-base font-medium text-sheet">{siteConfig.name}</p>
          <p>
            <strong className="font-semibold text-sheet">Not legal advice.</strong> {siteConfig.disclaimer.short}
          </p>
          <p className="pt-2 text-xs text-sheet/75">
            © {new Date().getFullYear()} {org.name}
          </p>
        </div>
        <ul className="eyebrow flex flex-wrap gap-x-6 gap-y-3 md:flex-col md:items-end">
          <li><Link className={linkClass} href="/">Browse all forms</Link></li>
          <li><Link className={linkClass} href="/assistant">Ask the assistant</Link></li>
          <li><Link className={linkClass} href="/about">About and disclaimer</Link></li>
          <li><Link className={linkClass} href="/about#privacy">Privacy</Link></li>
          <li><a className={linkClass} href={org.url}>{org.shortName}</a></li>
        </ul>
      </div>
    </footer>
  );
}
