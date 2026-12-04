import { FileDocIcon, FilePdfIcon } from "@phosphor-icons/react/ssr";
import { siteConfig } from "@/config/site";

export function downloadHref(slug: string, ext: "pdf" | "docx") {
  return `${siteConfig.downloadsPath}/${slug}.${ext}`;
}

const base = "btn-label inline-flex items-center justify-center rounded-[4px] border no-underline transition-colors";
const primary = "on-dark border-plum bg-plum text-sheet hover:bg-plum-dark";
const secondary = "border-plum bg-sheet text-plum hover:bg-plum-tint";

/** PDF and Word download links. `size="lg"` for the detail page. */
export function DownloadButtons({ slug, title, size = "sm" }: { slug: string; title: string; size?: "sm" | "lg" }) {
  if (size === "lg") {
    return (
      <div className="flex flex-col flex-wrap gap-2 sm:flex-row">
        <a href={downloadHref(slug, "pdf")} download className={`${base} ${primary} min-h-12 gap-2 px-5 !text-[0.82rem]`} aria-label={`Download PDF: ${title}`}>
          <FilePdfIcon size={22} weight="bold" aria-hidden="true" />
          Download PDF
        </a>
        <a href={downloadHref(slug, "docx")} download className={`${base} ${secondary} min-h-12 gap-2 px-5 !text-[0.82rem]`} aria-label={`Download Word: ${title} (editable)`}>
          <FileDocIcon size={22} weight="bold" aria-hidden="true" />
          Download Word
        </a>
      </div>
    );
  }
  // Compact: a "Download" label over two equal buttons, so they fit side by side in a card.
  return (
    <div>
      <p className="eyebrow mb-2 text-[0.66rem] text-ink-soft" aria-hidden="true">
        Download
      </p>
      <div className="grid max-w-80 grid-cols-2 gap-2">
        <a href={downloadHref(slug, "pdf")} download className={`${base} ${primary} min-h-11 gap-1.5 px-2`} aria-label={`Download PDF: ${title}`}>
          <FilePdfIcon size={18} weight="bold" aria-hidden="true" />
          PDF
        </a>
        <a href={downloadHref(slug, "docx")} download className={`${base} ${secondary} min-h-11 gap-1.5 px-2`} aria-label={`Download Word: ${title} (editable)`}>
          <FileDocIcon size={18} weight="bold" aria-hidden="true" />
          Word
        </a>
      </div>
    </div>
  );
}
