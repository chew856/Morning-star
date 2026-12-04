import Image from "next/image";
import { siteConfig } from "@/config/site";

/** The publishing organization's logo (Morning Star Exchange). */
export function OrgLogo({
  variant = "light-bg",
  className = "h-16 w-auto",
  priority = false,
}: {
  variant?: "light-bg" | "dark-bg";
  className?: string;
  priority?: boolean;
}) {
  const { organization: org } = siteConfig;
  return (
    <Image
      src={variant === "dark-bg" ? org.logoOnDark : org.logo}
      alt={org.shortName}
      width={org.logoSize.width}
      height={org.logoSize.height}
      className={className}
      priority={priority}
    />
  );
}
