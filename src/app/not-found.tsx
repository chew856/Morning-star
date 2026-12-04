import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 pt-20 sm:px-8">
      <p className="eyebrow text-ink-soft">404</p>
      <h1 className="mt-2 text-3xl font-medium">We couldn’t find that page</h1>
      <p className="mt-3 text-ink-soft">The form may have been renamed. Search the library or ask the assistant instead.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="on-dark inline-flex min-h-11 items-center rounded-[4px] bg-plum px-4 font-semibold text-sheet hover:bg-plum-dark">
          Browse all forms
        </Link>
        <Link href="/assistant" className="inline-flex min-h-11 items-center rounded-[4px] border border-plum px-4 font-semibold text-plum hover:bg-plum-tint">
          Ask the assistant
        </Link>
      </div>
    </div>
  );
}
