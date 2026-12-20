"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  FILTER_FIELDS,
  SORT_OPTIONS,
  buildQueryString,
  toLabel,
} from "../../lib/breedFilters";

const selectClasses =
  "h-11 w-full rounded-full border border-ink/10 bg-white px-4 text-sm outline-none transition focus:border-brand-500";

export default function BreedFilters({ basePath, current, options }) {
  const router = useRouter();
  const formRef = useRef(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const activeFields = FILTER_FIELDS.filter((field) => current[field.key]);
  const hasActive = activeFields.length > 0 || Boolean(current.q);

  // Update the URL; the server page then loads the matching breeds
  function navigate(changes) {
    const query = buildQueryString({ ...current, ...changes, page: 1 });
    router.push(query ? `${basePath}?${query}` : basePath, { scroll: false });
  }

  function handleSearch(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q");
    navigate({ q: String(value ?? "").trim().slice(0, 100) });
  }

  function clearAll() {
    formRef.current?.reset();
    navigate({
      q: "",
      size: "",
      energy: "",
      grooming: "",
      coat: "",
      temperament: "",
    });
  }

  // Small "chips" showing what is currently applied
  const chips = [];
  if (current.q) {
    chips.push({ key: "q", label: `Search: “${current.q}”` });
  }
  activeFields.forEach((field) => {
    const option = options[field.key]?.find(
      (item) => item.value === current[field.key]
    );
    chips.push({
      key: field.key,
      label: `${field.label}: ${option ? option.label : toLabel(current[field.key])}`,
    });
  });

  return (
    <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-ink/5 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search by breed name */}
        <form
          key={current.q}
          ref={formRef}
          onSubmit={handleSearch}
          role="search"
          className="flex flex-1 items-center gap-2 rounded-full border border-ink/10 bg-cream/60 py-1 pl-4 pr-1 focus-within:border-brand-500"
        >
          <Search size={18} aria-hidden="true" className="shrink-0 text-muted" />
          <label htmlFor="breed-search" className="sr-only">
            Search by breed name
          </label>
          <input
            id="breed-search"
            name="q"
            type="search"
            defaultValue={current.q}
            maxLength={100}
            placeholder="Search by breed name"
            className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
          >
            Search
          </button>
        </form>

        <div className="flex gap-3">
          {/* Sort */}
          <div className="flex-1 sm:w-40 sm:flex-none">
            <label htmlFor="breed-sort" className="sr-only">
              Sort breeds
            </label>
            <select
              id="breed-sort"
              value={current.sort}
              onChange={(event) => navigate({ sort: event.target.value })}
              className={selectClasses}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  Sort: {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Show/hide filters (phones and tablets only) */}
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="filter-panel"
            onClick={() => setPanelOpen((open) => !open)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 text-sm font-medium transition hover:bg-brand-50 lg:hidden"
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            Filters
            {activeFields.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs text-white">
                {activeFields.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* The five filters */}
      <div
        id="filter-panel"
        className={`${
          panelOpen ? "grid" : "hidden lg:grid"
        } mt-4 gap-4 sm:grid-cols-2 lg:grid-cols-5`}
      >
        {FILTER_FIELDS.map((field) => (
          <div key={field.key}>
            <label
              htmlFor={`filter-${field.key}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
            >
              {field.label}
            </label>
            <select
              id={`filter-${field.key}`}
              value={current[field.key]}
              onChange={(event) => navigate({ [field.key]: event.target.value })}
              className={selectClasses}
            >
              <option value="">Any</option>
              {(options[field.key] ?? []).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Applied filters + Clear all */}
      {hasActive && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/5 pt-4">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => navigate({ [chip.key]: "" })}
              aria-label={`Remove filter ${chip.label}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1.5 text-xs font-medium text-brand-700 transition hover:bg-brand-500 hover:text-white"
            >
              {chip.label}
              <X size={14} aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="ml-1 text-sm font-semibold text-brand-600 underline-offset-4 transition hover:text-brand-700 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}