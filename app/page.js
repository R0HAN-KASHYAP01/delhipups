import {
  getBreedCounts,
  getFeaturedBreeds,
  getPopularBreeds,
} from "../lib/breeds";
import Hero from "../components/home/Hero";
import BreedSection from "../components/home/BreedSection";
import CategorySection from "../components/home/CategorySection";
import ServicesSection from "../components/home/ServicesSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import CareGuidance from "../components/home/CareGuidance";
import ContactCta from "../components/home/ContactCta";

export const revalidate = 60;

export default async function HomePage() {
  const [featuredDogs, featuredCats, popularBreeds, counts] = await Promise.all([
    getFeaturedBreeds("dog", 4),
    getFeaturedBreeds("cat", 4),
    getPopularBreeds(4),
    getBreedCounts(),
  ]);

  // Prefer a featured breed that has a photo for the hero
  const heroDog = featuredDogs.find((breed) => breed.image) ?? null;
  const heroCat = featuredCats.find((breed) => breed.image) ?? null;

  return (
    <>
      <Hero dogBreed={heroDog} catBreed={heroCat} counts={counts} />

      <BreedSection
        id="featured-dogs"
        eyebrow="Featured dogs"
        title="Dog breeds we love"
        description="Hand-picked breeds to start your search."
        href="/dogs"
        linkLabel="View all dogs"
        breeds={featuredDogs}
        emptyTitle="No featured dogs yet"
        emptyDescription="Featured dog breeds will appear here soon."
      />

      <BreedSection
        id="featured-cats"
        eyebrow="Featured cats"
        title="Cat breeds worth meeting"
        description="From playful chatterboxes to calm lap companions."
        href="/cats"
        linkLabel="View all cats"
        breeds={featuredCats}
        emptyTitle="No featured cats yet"
        emptyDescription="Featured cat breeds will appear here soon."
        background="bg-white"
      />

            <CategorySection counts={counts} />

      <ServicesSection />

      <BreedSection
        id="popular-breeds"
        eyebrow="Popular breeds"
        title="What everyone is exploring"
        description="The most viewed breed profiles on DelhiPups."
        breeds={popularBreeds}
        emptyTitle="No popular breeds yet"
        emptyDescription="Popular breeds will appear here as people explore."
        background="bg-white"
      />

      <WhyChooseUs />
      <CareGuidance />
      <ContactCta />
    </>
  );
}