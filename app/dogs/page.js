import BreedListingPage from "../../components/breeds/BreedListingPage";

export const metadata = {
  title: "Dog Breeds",
  description:
    "Browse dog breeds and filter by size, activity level, coat, grooming needs and temperament.",
  alternates: { canonical: "/dogs" },
};

export default function DogsPage({ searchParams }) {
  return <BreedListingPage animalType="dog" searchParams={searchParams} />;
}