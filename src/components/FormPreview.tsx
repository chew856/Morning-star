import type { FormBlock, FormField, FormTemplate } from "@/lib/catalog/types";
import { getCategory } from "@/lib/catalog/categories";
import { siteConfig } from "@/config/site";

/** Highlights [Bracketed placeholders] so organizations see what to replace. */
function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? (
          <mark key={i} className="rounded-[2px] bg-manila px-0.5 text-ink">
            {p}
          </mark>
        ) : (
          p
        ),
      )}
    </>
  );
}

function Field({ f }: { f: FormField }) {
  const extra = Math.max(0, (f.lines ?? 1) - 1);
  return (
    <div>
      <div className="write-line flex items-end gap-2 pb-0.5">
        <span className="text-[0.85rem] font-semibold text-ink">
          <Text>{f.label}</Text>
          {f.hint && <span className="font-normal text-ink-soft"> {f.hint}</span>}:
        </span>
      </div>
      {Array.from({ length: extra }, (_, i) => (
        <div key={i} className="write-line mt-1.5" aria-hidden="true" />
      ))}
    </div>
  );
}

const Box = () => <span aria-hidden="true" className="mt-[0.3em] inline-block h-3.5 w-3.5 shrink-0 border-[1.5px] border-ink bg-sheet" />;

function Block({ block }: { block: FormBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h3 className="mt-7 border-b-2 border-pine pb-1 font-display text-lg font-semibold text-pine first:mt-0">
          <Text>{block.text}</Text>
        </h3>
      );
    case "paragraph":
      return (
        <p className="mt-3 text-[0.95rem] leading-relaxed">
          <Text>{block.text}</Text>
        </p>
      );
    case "note":
      return (
        <p className="mt-3 text-sm italic text-ink-soft">
          <Text>{block.text}</Text>
        </p>
      );
    case "fields": {
      const cols = block.columns ?? 1;
      const grid = cols === 3 ? "sm:grid-cols-3" : cols === 2 ? "sm:grid-cols-2" : "";
      return (
        <div className={`mt-4 grid gap-x-6 gap-y-4 ${grid}`}>
          {block.fields.map((f, i) => (
            <div key={i} className={(f.lines ?? 1) > 1 ? "sm:col-span-full" : ""}>
              <Field f={f} />
            </div>
          ))}
        </div>
      );
    }
    case "checkboxes":
      return (
        <div className="mt-4">
          {block.label && (
            <p className="text-[0.9rem] font-semibold">
              <Text>{block.label}</Text>
            </p>
          )}
          <ul className={`mt-1.5 ${block.inline ? "flex flex-wrap gap-x-5 gap-y-1.5" : "space-y-1.5"}`}>
            {block.options.map((o, i) => (
              <li key={i} className="flex gap-2 text-[0.92rem]">
                <Box />
                <span>
                  <Text>{o}</Text>
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "list": {
      const L = block.ordered ? "ol" : "ul";
      return (
        <L className={`mt-3 space-y-1.5 pl-6 text-[0.93rem] ${block.ordered ? "list-decimal" : "list-disc marker:text-pine"}`}>
          {block.items.map((it, i) => (
            <li key={i}>
              <Text>{it}</Text>
            </li>
          ))}
        </L>
      );
    }
    case "table": {
      const rows: string[][] = Array.isArray(block.rows)
        ? block.rows
        : Array.from({ length: Math.min(block.rows, 4) }, () => block.columns.map(() => ""));
      const hidden = !Array.isArray(block.rows) && block.rows > 4 ? block.rows - 4 : 0;
      return (
        <div className="mt-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-[0.85rem]">
              <thead>
                <tr>
                  {block.columns.map((c, i) => (
                    <th key={i} scope="col" className="border border-rule-strong bg-pine-tint px-2 py-1.5 font-semibold text-pine-dark">
                      {c || <span className="sr-only">Row label</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className={/^total/i.test(r[0] ?? "") ? "bg-manila/60 font-semibold" : ""}>
                    {r.map((c, j) => (
                      <td key={j} className="h-8 border border-rule-strong px-2 py-1">
                        <Text>{c}</Text>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {hidden > 0 && <p className="mt-1 text-xs text-ink-soft">+ {hidden} more blank rows in the downloadable file</p>}
        </div>
      );
    }
    case "signatures":
      return (
        <div className="mt-5 space-y-6">
          {block.signers.map((s, i) => (
            <div key={i}>
              <p className="text-sm font-semibold text-pine">{s}</p>
              <div className="mt-6 grid grid-cols-[2fr_1fr] gap-6">
                <div className="border-b border-ink pb-0.5 pt-4 text-xs text-ink-soft" />
                <div className="border-b border-ink" />
              </div>
              <div className="grid grid-cols-[2fr_1fr] gap-6 text-xs text-ink-soft">
                <span>Signature</span>
                <span>Date</span>
              </div>
              <div className="mt-5 w-2/3 border-b border-ink" />
              <span className="text-xs text-ink-soft">Printed name (and title, if applicable)</span>
            </div>
          ))}
        </div>
      );
  }
}

/** Full, readable on-page rendering of a form, styled as a sheet of paper. */
export function FormPreview({ form }: { form: FormTemplate }) {
  return (
    <div className="rounded-[var(--radius-paper)] border border-rule-strong bg-sheet px-5 py-7 shadow-[0_1px_0_#d8d3c4,0_10px_24px_-18px_rgba(29,42,40,0.35)] sm:px-10 sm:py-10">
      <div className="h-1.5 bg-pine" aria-hidden="true" />
      <div className="h-0.5 bg-marigold" aria-hidden="true" />
      <p className="mt-5 text-xs text-ink-soft">
        <Text>{"[Organization Name] | [Address] | [Phone] | [Website]"}</Text>
      </p>
      <p className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl" aria-hidden="true">
        {form.title}
      </p>
      <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-pine">{getCategory(form.category).label}</p>
      <p className="mt-5 border-l-[3px] border-pine bg-manila/50 px-4 py-3 text-[0.92rem] italic">
        <span className="font-semibold not-italic">Purpose: </span>
        <Text>{form.purpose}</Text>
      </p>
      <div className="mt-6">
        {form.body.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </div>
      <p className="mt-10 border-t border-rule pt-3 text-xs italic text-ink-soft">{siteConfig.disclaimer.short}</p>
    </div>
  );
}
