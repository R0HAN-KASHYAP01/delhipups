import { Search, SearchX, TriangleAlert } from "lucide-react";
import { searchBreeds, SEARCH_LIMIT } from "../../lib/breedSearch";
import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import BreedCard from "../../components/breeds/BreedCard";

export const metadata = {
  title: "Search breeds",
  description: "Search dog and cat breeds by name.",
  robots: { index: false, follow: true },
};

function ResultGroup({ id, title, breeds }) {
  if (breeds.length === 0) return null;

  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="font-display text-2xl font-semibold">
        {title}{" "}
        <span className="text-base font-normal text-muted">({breeds.length})</span>
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {breeds.map((breed) => (
          <BreedCard key={breed.id} breed={breed} />
        ))}
      </div>
    </section>
  );
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  const q = String(raw ?? "").trim().slice(0, 100);

  const { dogs, cats, total, error } = await searchBreeds(q);

  return (
    <>
      <section className="border-b border-ink/5 bg-white py-12">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Search
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            {q ? `Results for “${q}”` : "Search all breeds"}
          </h1>

          <form
            key={q}
            action="/search"
            method="get"
            role="search"
            className="mt-6 flex max-w-xl items-center gap-2 rounded-full bg-cream p-1.5 ring-1 ring-ink/10 focus-within:ring-brand-500"
          >
            <Search
              size={18}
              aria-hidden="true"
              className="ml-3 shrink-0 text-muted"
            />
            <label htmlFor="search-page-input" className="sr-only">
              Search breeds by name
            </label>
            <input
              id="search-page-input"
              name="q"
              type="search"
              defaultValue={q}
              maxLength={100}
              placeholder="Search a breed, e.g. Labrador"
              className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
            <Button type="submit" size="sm">
              Search
            </Button>
          </form>
        </Container>
      </section>

      <Container className="py-10">
        {!q ? (
          <EmptyState
            icon={Search}
            title="What breed are you looking for?"
            description="Type a breed name above, or browse our full lists of dogs and cats."
          >
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/dogs">Browse dogs</Button>
              <Button href="/cats" variant="secondary">
                Browse cats
              </Button>
            </div>
          </EmptyState>
        ) : error ? (
          <EmptyState
            icon={TriangleAlert}
            title="We couldn’t complete your search"
            description="Something went wrong on our side. Please try again in a moment."
          />
        ) : total === 0 ? (
          <EmptyState
            icon={SearchX}
            title={`No breeds found for “${q}”`}
            description="Check the spelling, try a shorter name, or browse the full lists."
          >
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/dogs">Browse dogs</Button>
              <Button href="/cats" variant="secondary">
                Browse cats
              </Button>
            </div>
          </EmptyState>
        ) : (
          <>
            <p aria-live="polite" className="text-sm text-muted">
              Found <span className="font-semibold text-ink">{total}</span>{" "}
              {total === 1 ? "breed" : "breeds"}
              {total >= SEARCH_LIMIT && ". Showing the first results. Try a more specific name to narrow it down"}
            </p>
            <ResultGroup id="dog-results" title="Dog breeds" breeds={dogs} />
            <ResultGroup id="cat-results" title="Cat breeds" breeds={cats} />
          </>
        )}
      </Container>
    </>
  );
}