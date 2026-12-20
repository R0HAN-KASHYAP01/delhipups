import { notFound } from "next/navigation";
import BreedDetail from "../../../components/breeds/BreedDetail";
import { getBreedBySlug, getPublishedBreedSlugs } from "../../../lib/breeds";
import { buildBreedMetadata } from "../../../lib/breedSeo";

export const revalidate = 60;

export async function generateStaticParams() {
  return getPublishedBreedSlugs("dog");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const breed = await getBreedBySlug("dog", slug);
  return breed ? buildBreedMetadata(breed) : { title: "Breed not found" };
}

export default async function DogBreedPage({ params }) {
  const { slug } = await params;
  const breed = await getBreedBySlug("dog", slug);

  if (!breed) notFound();

  return <BreedDetail breed={breed} />;
}