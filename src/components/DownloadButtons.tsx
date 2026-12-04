import { FileDocIcon, FilePdfIcon } from "@phosphor-icons/react/ssr";
import { siteConfig } from "@/config/site";

export function downloadHref(slug: string, ext: "pdf" | "docx") {
  return `${siteConfig.downloadsPath}/${slug}.${ext}`;
}

/** PDF and Word download links. `size="lg"` for the detail page. */
export function DownloadButtons({ slug, title, size = "sm" }: { slug: string; title: string; size?: "sm" | "lg" }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-[4px] border font-semibold no-underline transition-colors";
  const dims = size === "lg" ? "min-h-12 px-5 text-base" : "min-h-11 px-3.5 text-sm";
  return (
    <div className={`flex flex-wrap gap-2 ${size === "lg" ? "flex-col sm:flex-row" : ""}`}>
      <a
        href={downloadHref(slug, "pdf")}
        download
        className={`${base} ${dims} on-dark border-pine bg-pine text-sheet hover:bg-pine-dark`}
        aria-label={`Download ${title} as PDF`}
      >
        <FilePdfIcon size={size === "lg" ? 22 : 18} weight="bold" aria-hidden="true" />
        Download PDF
      </a>
      <a
        href={downloadHref(slug, "docx")}
        download
        className={`${base} ${dims} border-pine bg-sheet text-pine hover:bg-pine-tint`}
        aria-label={`Download ${title} as an editable Word file`}
      >
        <FileDocIcon size={size === "lg" ? 22 : 18} weight="bold" aria-hidden="true" />
        Download Word
      </a>
    </div>
  );
}
