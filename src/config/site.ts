/**
 * Site-wide settings. Rename the library here and it changes everywhere:
 * page headers, metadata, the chat assistant and every generated PDF / Word file.
 */
export const siteConfig = {
  name: "Morning Star Exchange Form Library",
  /** Shown beside the logo in the header, where the logo already says "Morning Star Exchange". */
  shortName: "Form Library",
  tagline:
    "Free, ready-to-use form templates for nonprofits. Search, preview and download them in PDF or Word. No sign-up needed.",
  description:
    "A free, searchable library of professional form templates for nonprofit organizations: HR, volunteers, waivers, donations, grants, finance, board governance and programs. Download as PDF or editable Word.",
  /** Optional public URL of the deployed site, used in metadata. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  disclaimer: {
    full: "These templates are provided for general informational purposes and are not legal advice. Review them with a qualified professional and adapt them to your local laws before use.",
    short: "Templates are for general information only and are not legal advice. Review with a qualified professional and adapt to your local laws before use.",
  },
  /** The organization that publishes the library. Its logo appears in the header and footer. */
  organization: {
    name: "Morning Star Exchange Inc.",
    shortName: "Morning Star Exchange",
    url: "https://morningstarexchange.ca",
    /** Logo for light backgrounds and its light version for dark backgrounds (under /public). */
    logo: "/brand/morning-star-exchange-logo.png",
    logoOnDark: "/brand/morning-star-exchange-logo-light.png",
    /** Intrinsic size of both logo files, in pixels. */
    logoSize: { width: 577, height: 281 },
  },
  /** Folder (under /public) where generated PDF and Word files live. */
  downloadsPath: "/downloads",
} as const;

export type SiteConfig = typeof siteConfig;
