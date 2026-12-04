/**
 * Site-wide settings. Rename the library here and it changes everywhere:
 * page headers, metadata, the chat assistant and every generated PDF / Word file.
 */
export const siteConfig = {
  name: "Community Nonprofit Resource Library",
  shortName: "Resource Library",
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
  /** Folder (under /public) where generated PDF and Word files live. */
  downloadsPath: "/downloads",
} as const;

export type SiteConfig = typeof siteConfig;
