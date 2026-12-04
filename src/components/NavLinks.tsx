"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Library" },
  { href: "/assistant", label: "Ask the assistant" },
  { href: "/about", label: "About" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main">
      <ul className="eyebrow -mx-2 flex flex-wrap items-center gap-x-1 max-sm:tracking-[0.1em] sm:mx-0">
        {LINKS.map((l) => {
          const active = l.href === "/" ? pathname === "/" || pathname.startsWith("/forms") : pathname.startsWith(l.href);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center px-2 underline-offset-[6px] sm:px-3 ${
                  active ? "font-bold text-plum underline decoration-gold decoration-2" : "text-ink-soft hover:text-plum hover:underline decoration-rule-strong"
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
