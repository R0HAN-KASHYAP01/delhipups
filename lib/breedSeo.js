import { getBreedPath } from "./breedUtils";

// Builds the page title, description and social-sharing (Open Graph) data
export function buildBreedMetadata(breed) {
  const typeLabel = breed.animal_type === "cat" ? "Cat" : "Dog";
  const title = `${breed.name} ${typeLabel} Breed Info`;

  const description =
    breed.short_description.length > 160
      ? `${breed.short_description.slice(0, 157).trimEnd()}…`
      : breed.short_description;

  const path = getBreedPath(breed);
  const image = breed.images?.[0];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Breedwise`,
      description,
      url: path,
      siteName: "Breedwise",
      type: "article",
      images: image
        ? [{ url: image.image_url, alt: image.alt_text || breed.name }]
        : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: `${title} | Breedwise`,
      description,
      images: image ? [image.image_url] : undefined,
    },
  };
}