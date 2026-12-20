import { Suspense } from "react";
import { getTemperamentOptions } from "../../lib/breeds";
import {
  buildQueryString,
  getFilterOptions,
  parseFilters,
} from "../../lib/breedFilters";
import Container from "../ui/Container";
import BreedFilters from "./BreedFilters";
import BreedResults from "./BreedResults";
import BreedGridSkeleton from "./BreedGridSkeleton";

const copy = {
  dog: {
    eyebrow: "Dog breeds",
    title: "Find your perfect dog breed",
    description:
      "Search and filter by size, energy, coat and more to find a dog that suits your home and lifestyle.",
    basePath: "/dogs",
  },
  cat: {
    eyebrow: "Cat breeds",
    title: "Find your perfect cat breed",
    description:
      "Compare personalities, coats and care needs to find a cat that fits the way you live.",
    basePath: "/cats",
  },
};

export default async function BreedListingPage({ animalType, searchParams }) {
  const params = await searchParams;
  const filters = parseFilters(params, animalType);
  const temperaments = await getTemperamentOptions(animalType);
  const options = getFilterOptions(animalType, temperaments);
  const { eyebrow, title, description, basePath } = copy[animalType];

  // The results area shows skeletons whenever search or filters change.
  // "page" is left out of the key, so Load More doesn't reset the scroll position.
  const resultsKey = buildQueryString({ ...filters, page: 1 });

  return (
    <>
      <section className="border-b border-ink/5 bg-white py-12">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-muted">{description}</p>
        </Container>
      </section>

      <Container className="py-10">
        <BreedFilters basePath={basePath} current={filters} options={options} />

        <div className="mt-8">
          <Suspense key={resultsKey} fallback={<BreedGridSkeleton />}>
            <BreedResults
              animalType={animalType}
              filters={filters}
              basePath={basePath}
            />
          </Suspense>
        </div>
      </Container>
    </>
  );
}