import { SearchX, TriangleAlert, PawPrint } from "lucide-react";
import { getBreeds } from "../../lib/breeds";
import {
  buildQueryString,
  hasActiveFilters,
} from "../../lib/breedFilters";
import BreedCard from "./BreedCard";
import LoadMoreButton from "./LoadMoreButton";
import EmptyState from "../ui/EmptyState";
import Button from "../ui/Button";

export default async function BreedResults({ animalType, filters, basePath }) {
  const { breeds, total, hasMore, error } = await getBreeds({
    animalType,
    filters,
  });

  if (error) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We couldn’t load the breeds"
        description="Something went wrong on our side. Please try again in a moment."
      >
        <Button href={basePath} variant="secondary">
          Try again
        </Button>
      </EmptyState>
    );
  }

  if (breeds.length === 0) {
    const filtered = hasActiveFilters(filters);

    return (
      <EmptyState
        icon={filtered ? SearchX : PawPrint}
        title={filtered ? "No breeds match your search" : `No ${animalType} breeds yet`}
        description={
          filtered
            ? "Try a different name, or remove some filters to see more breeds."
            : "New breeds are added regularly. Please check back soon."
        }
      >
        {filtered && (
          <Button href={basePath} variant="secondary">
            Clear all filters
          </Button>
        )}
      </EmptyState>
    );
  }

  const nextQuery = buildQueryString({ ...filters, page: filters.page + 1 });
  const noun = `${animalType} breed${total === 1 ? "" : "s"}`;

  return (
    <div>
      <p aria-live="polite" className="mb-6 text-sm text-muted">
        Showing <span className="font-semibold text-ink">{breeds.length}</span>{" "}
        of <span className="font-semibold text-ink">{total}</span> {noun}
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {breeds.map((breed) => (
          <BreedCard key={breed.id} breed={breed} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-12 flex justify-center">
          <LoadMoreButton href={`${basePath}?${nextQuery}`} />
        </div>
      )}
    </div>
  );
}