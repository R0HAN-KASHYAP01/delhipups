import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import {
  ADMIN_PAGE_SIZE,
  getAdminBreeds,
  parseAdminBreedParams,
} from "../../../../lib/adminBreeds";
import BreedFilters from "../../../../components/admin/BreedFilters";
import BreedTable from "../../../../components/admin/BreedTable";
import Button from "../../../../components/ui/Button";

export const metadata = { title: "Breeds" };

// Builds a link to another page of the same filtered list
function pageHref(params, page) {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.type) search.set("type", params.type);
  if (params.status) search.set("status", params.status);
  if (params.sort !== "recent") search.set("sort", params.sort);
  if (page > 1) search.set("page", String(page));
  const qs = search.toString();
  return qs ? `/admin/breeds?${qs}` : "/admin/breeds";
}

const pagerClasses =
  "inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-ink/10 transition hover:bg-brand-50";

export default async function AdminBreedsPage({ searchParams }) {
  const params = parseAdminBreedParams(await searchParams);
  const { breeds, total, page, error } = await getAdminBreeds(params);

  const totalPages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));
  const firstShown = total === 0 ? 0 : (page - 1) * ADMIN_PAGE_SIZE + 1;
  const lastShown = (page - 1) * ADMIN_PAGE_SIZE + breeds.length;
  const filtered = Boolean(params.q || params.type || params.status);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">Breeds</h1>
          <p className="mt-1 text-sm text-muted">
            Search, publish, feature and delete breeds.
          </p>
        </div>
        <Button href="/admin/breeds/new" size="sm">
          <Plus size={16} aria-hidden="true" />
          Add breed
        </Button>
      </div>

      <div className="mt-6">
        <BreedFilters params={params} />
      </div>

      <div className="mt-6">
        {error ? (
          <p role="alert" className="rounded-2xl bg-brand-50 px-5 py-4 text-sm text-brand-700">
            Could not load breeds. Please refresh the page.
          </p>
        ) : breeds.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-14 text-center shadow-sm ring-1 ring-ink/5">
            <p className="font-display text-xl font-semibold">
              {filtered ? "No breeds match these filters" : "No breeds yet"}
            </p>
            <p className="mt-1 text-sm text-muted">
              {filtered
                ? "Try a different search or clear the filters."
                : "Add your first breed to get started."}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-3 text-sm text-muted" aria-live="polite">
              Showing {firstShown}–{lastShown} of {total}
            </p>
            <BreedTable breeds={breeds} />
          </>
        )}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between">
          {page > 1 ? (
            <Link href={pageHref(params, page - 1)} className={pagerClasses}>
              <ChevronLeft size={16} aria-hidden="true" /> Previous
            </Link>
          ) : (
            <span />
          )}
          <p className="text-sm text-muted">
            Page {page} of {totalPages}
          </p>
          {page < totalPages ? (
            <Link href={pageHref(params, page + 1)} className={pagerClasses}>
              Next <ChevronRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}