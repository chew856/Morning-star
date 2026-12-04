"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FunnelIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { CATEGORIES } from "@/lib/catalog/categories";
import { AUDIENCES, TAGS, type Audience, type CategoryId, type Tag } from "@/lib/catalog/types";
import {
  buildIndex,
  EMPTY_FILTERS,
  filtersToParams,
  paramsToFilters,
  searchForms,
  type Filters,
  type SearchDoc,
} from "@/lib/search";
import { CategoryIcon } from "./CategoryIcon";
import { FormCard } from "./FormCard";

const EXAMPLES = ["volunteer waiver", "donation receipt", "grant report", "photo release", "board"];

type Group = "categories" | "tags" | "audiences";

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function Library({ docs }: { docs: SearchDoc[] }) {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<Filters>(() => {
    const f = paramsToFilters(searchParams);
    return {
      ...f,
      categories: f.categories.filter((c) => CATEGORIES.some((x) => x.id === c)),
      tags: f.tags.filter((t) => (TAGS as readonly string[]).includes(t)),
      audiences: f.audiences.filter((a) => (AUDIENCES as readonly string[]).includes(a)),
    };
  });
  const index = useMemo(() => buildIndex(docs), [docs]);
  const results = useMemo(() => searchForms(index, filters), [index, filters]);
  const resultsHeading = useRef<HTMLHeadingElement>(null);

  // Keep the URL in sync so filtered views can be bookmarked and shared.
  useEffect(() => {
    const t = setTimeout(() => {
      const qs = filtersToParams(filters).toString();
      const url = qs ? `?${qs}` : window.location.pathname;
      window.history.replaceState(null, "", url);
    }, 250);
    return () => clearTimeout(t);
  }, [filters]);

  /** How many results there would be if `value` were toggled on in `group`. */
  const facetCount = (group: Group, value: string) => {
    const current = filters[group] as string[];
    if (current.includes(value)) return results.length;
    const next: Filters =
      group === "tags"
        ? { ...filters, tags: [...filters.tags, value as Tag] }
        : { ...filters, [group]: [value] };
    return searchForms(index, next).length;
  };

  const activeCount = filters.categories.length + filters.tags.length + filters.audiences.length;
  const anyActive = activeCount > 0 || filters.query.trim() !== "";
  const reset = () => setFilters(EMPTY_FILTERS);

  const tagOptions = TAGS.filter((t) => docs.some((d) => d.tags.includes(t)));
  const audienceOptions = AUDIENCES.filter((a) => docs.some((d) => d.audience.includes(a)));

  const filterPanel = (
    <div className="space-y-7">
      <FilterGroup legend="Category" hint="Show any selected">
        {CATEGORIES.map((c) => (
          <FilterOption
            key={c.id}
            checked={filters.categories.includes(c.id)}
            onChange={() => setFilters((f) => ({ ...f, categories: toggle<CategoryId>(f.categories, c.id) }))}
            count={facetCount("categories", c.id)}
            icon={<CategoryIcon id={c.id} size={17} className="text-plum" />}
          >
            {c.label}
          </FilterOption>
        ))}
      </FilterGroup>
      <FilterGroup legend="Tags" hint="Match every selected tag">
        {tagOptions.map((t) => (
          <FilterOption
            key={t}
            checked={filters.tags.includes(t)}
            onChange={() => setFilters((f) => ({ ...f, tags: toggle<Tag>(f.tags, t) }))}
            count={facetCount("tags", t)}
          >
            {t}
          </FilterOption>
        ))}
      </FilterGroup>
      <FilterGroup legend="Who fills it in or receives it" hint="Show any selected">
        {audienceOptions.map((a) => (
          <FilterOption
            key={a}
            checked={filters.audiences.includes(a)}
            onChange={() => setFilters((f) => ({ ...f, audiences: toggle<Audience>(f.audiences, a) }))}
            count={facetCount("audiences", a)}
          >
            {a}
          </FilterOption>
        ))}
      </FilterGroup>
    </div>
  );

  const chips: { label: string; remove: () => void }[] = [
    ...filters.categories.map((c) => ({
      label: CATEGORIES.find((x) => x.id === c)!.label,
      remove: () => setFilters((f) => ({ ...f, categories: f.categories.filter((v) => v !== c) })),
    })),
    ...filters.tags.map((t) => ({ label: t, remove: () => setFilters((f) => ({ ...f, tags: f.tags.filter((v) => v !== t) })) })),
    ...filters.audiences.map((a) => ({
      label: a,
      remove: () => setFilters((f) => ({ ...f, audiences: f.audiences.filter((v) => v !== a) })),
    })),
  ];

  return (
    <>
      {/* Search */}
      <form
        role="search"
        className="mt-8 max-w-3xl"
        onSubmit={(e) => {
          e.preventDefault();
          resultsHeading.current?.focus();
        }}
      >
        <label htmlFor="library-search" className="mb-2 block font-semibold text-ink">
          Search forms
        </label>
        <div className="flex items-stretch overflow-hidden rounded-[4px] border-2 border-ink bg-sheet focus-within:outline focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-plum">
          <MagnifyingGlassIcon size={24} aria-hidden="true" className="ml-4 shrink-0 self-center text-ink-soft" />
          <input
            id="library-search"
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value.slice(0, 200) }))}
            placeholder="Search by name, topic or keyword"
            autoComplete="off"
            className="min-h-14 w-full bg-transparent px-3 text-lg text-ink placeholder:text-ink-soft/80 focus:outline-none"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => setFilters((f) => ({ ...f, query: "" }))}
              className="flex min-w-12 items-center justify-center text-ink-soft hover:text-ink"
              aria-label="Clear search"
            >
              <XIcon size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-ink-soft">
          <span className="mr-1">Popular:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, query: ex }))}
              className="min-h-9 rounded-[3px] px-2 font-medium text-plum underline decoration-rule-strong underline-offset-4 hover:decoration-plum"
            >
              {ex}
            </button>
          ))}
        </p>
      </form>

      <div className="mt-12 grid gap-10 lg:grid-cols-[17rem_1fr]">
        {/* Filters: sidebar on large screens, collapsible on small screens */}
        <aside aria-label="Filters" className="min-w-0">
          <details className="group rounded-[4px] border border-rule bg-sheet lg:hidden">
            <summary className="flex min-h-12 cursor-pointer items-center gap-2 px-4 font-semibold text-ink">
              <FunnelIcon size={18} aria-hidden="true" />
              Filters{activeCount ? ` (${activeCount} selected)` : ""}
            </summary>
            <div className="border-t border-rule px-4 py-5">{filterPanel}</div>
          </details>
          <div className="hidden lg:block">
            <h2 className="mb-5 flex items-center gap-2 font-display text-lg font-medium">
              <FunnelIcon size={18} aria-hidden="true" /> Filter forms
            </h2>
            {filterPanel}
          </div>
        </aside>

        {/* Results */}
        <section aria-labelledby="results-heading" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
            <h2
              id="results-heading"
              ref={resultsHeading}
              tabIndex={-1}
              className="font-display text-xl font-medium focus:outline-none"
              aria-live="polite"
            >
              {results.length === docs.length && !anyActive
                ? `All ${docs.length} forms`
                : `${results.length} of ${docs.length} forms`}
            </h2>
            <button
              type="button"
              onClick={reset}
              disabled={!anyActive}
              className="min-h-11 rounded-[4px] border border-ink px-4 text-sm font-semibold text-ink hover:bg-gold-tint disabled:cursor-not-allowed disabled:border-rule disabled:text-ink-soft/70 disabled:hover:bg-transparent"
            >
              Reset filters
            </button>
          </div>

          {chips.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Active filters">
              {chips.map((c) => (
                <li key={c.label}>
                  <button
                    type="button"
                    onClick={c.remove}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-[3px] border border-plum bg-plum-tint px-2.5 text-sm font-medium text-plum-dark hover:bg-gold-tint"
                    aria-label={`Remove filter: ${c.label}`}
                  >
                    {c.label}
                    <XIcon size={14} weight="bold" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {results.length > 0 ? (
            <ul className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2">
              {results.map((d) => (
                <li key={d.slug}>
                  <FormCard form={d} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 max-w-xl rounded-[4px] border border-dashed border-rule-strong bg-sheet p-8">
              <h3 className="font-display text-lg font-medium">No forms match those filters</h3>
              <p className="mt-2 text-ink-soft">
                Try fewer tags or a shorter search. You can also describe what you need to the assistant and it will
                suggest the closest forms.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={reset}
                  className="min-h-11 rounded-[4px] bg-plum px-4 font-semibold text-sheet on-dark hover:bg-plum-dark"
                >
                  Reset filters
                </button>
                <Link
                  href={`/assistant${filters.query ? `?q=${encodeURIComponent(filters.query)}` : ""}`}
                  className="inline-flex min-h-11 items-center rounded-[4px] border border-plum px-4 font-semibold text-plum hover:bg-plum-tint"
                >
                  Ask the assistant
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

function FilterGroup({ legend, hint, children }: { legend: string; hint: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="font-semibold text-ink">{legend}</legend>
      <p className="mb-2 text-xs text-ink-soft">{hint}</p>
      <div className="space-y-0.5">{children}</div>
    </fieldset>
  );
}

function FilterOption({
  checked,
  onChange,
  count,
  icon,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  count: number;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const empty = count === 0 && !checked;
  return (
    <label
      className={`flex min-h-10 cursor-pointer items-center gap-2.5 rounded-[3px] px-1.5 text-[0.94rem] hover:bg-plum-tint ${
        empty ? "text-ink-soft" : "text-ink"
      } ${checked ? "bg-plum-tint font-semibold" : ""}`}
    >
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4.5 w-4.5 shrink-0 accent-plum" />
      {icon}
      <span className="flex-1">{children}</span>
      <span className="text-xs tabular-nums text-ink-soft" aria-label={`${count} forms`}>
        {count}
      </span>
    </label>
  );
}
