"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

const selectClasses =
  "rounded-xl bg-white px-3 py-2.5 text-sm ring-1 ring-ink/15 focus:outline-none focus:ring-2 focus:ring-brand-500";

export default function BreedFilters({ params }) {
  const router = useRouter();
  const [q, setQ] = useState(params.q);

  const hasFilters = Boolean(params.q || params.type || params.status) || params.sort !== "recent";

  // Rebuilds the URL with the changed values; the page number always resets
  function update(changes) {
    const next = { ...params, ...changes };
    const search = new URLSearchParams();
    if (next.q) search.set("q", next.q);
    if (next.type) search.set("type", next.type);
    if (next.status) search.set("status", next.status);
    if (next.sort && next.sort !== "recent") search.set("sort", next.sort);
    const qs = search.toString();
    router.push(qs ? `/admin/breeds?${qs}` : "/admin/breeds");
  }

  function handleSearch(event) {
    event.preventDefault();
    update({ q: q.trim() });
  }

  function clearAll() {
    setQ("");
    router.push("/admin/breeds");
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <form onSubmit={handleSearch} role="search" className="relative min-w-[220px] flex-1">
        <label htmlFor="breed-search" className="sr-only">
          Search breeds by name
        </label>
        <Search
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          id="breed-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search breeds…"
          className="w-full rounded-xl bg-white py-2.5 pl-10 pr-3 text-sm ring-1 ring-ink/15 placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </form>

      <div>
        <label htmlFor="filter-type" className="sr-only">Animal type</label>
        <select
          id="filter-type"
          value={params.type}
          onChange={(e) => update({ type: e.target.value })}
          className={selectClasses}
        >
          <option value="">Dogs and cats</option>
          <option value="dog">Dogs</option>
          <option value="cat">Cats</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-status" className="sr-only">Status</label>
        <select
          id="filter-status"
          value={params.status}
          onChange={(e) => update({ status: e.target.value })}
          className={selectClasses}
        >
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft (unpublished)</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-sort" className="sr-only">Sort by</label>
        <select
          id="filter-sort"
          value={params.sort}
          onChange={(e) => update({ sort: e.target.value })}
          className={selectClasses}
        >
          <option value="recent">Recently added</option>
          <option value="oldest">Oldest first</option>
          <option value="az">Name A–Z</option>
          <option value="za">Name Z–A</option>
          <option value="popular">Most popular</option>
        </select>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-700 transition hover:bg-brand-50"
        >
          <X size={14} aria-hidden="true" />
          Clear
        </button>
      )}
    </div>
  );
}