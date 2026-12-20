import BreedListingPage from "../../components/breeds/BreedListingPage";

export const metadata = {
  title: "Cat Breeds",
  description:
    "Browse cat breeds and filter by size, activity level, coat, grooming needs and temperament.",
  alternates: { canonical: "/cats" },
};

export default function CatsPage({ searchParams }) {
  return <BreedListingPage animalType="cat" searchParams={searchParams} />;
}