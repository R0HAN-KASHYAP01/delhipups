import { cache } from "react";
import { createPublicClient } from "./supabase/public";
import { PAGE_SIZE } from "./breedFilters";

// The columns a breed card needs, plus its images
const CARD_COLUMNS = `
  id, animal_type, name, slug, short_description, size, temperament,
  lifespan_min_years, lifespan_max_years, energy_level, popularity,
  breed_images ( image_url, alt_text, is_primary, sort_order )
`;

// Everything a detail page needs
const DETAIL_COLUMNS = `
  *,
  breed_images ( id, image_url, alt_text, is_primary, sort_order )
`;

// Primary image first, then by sort order
function sortImages(images) {
  return [...(images ?? [])].sort(
    (a, b) =>
      Number(b.is_primary) - Number(a.is_primary) || a.sort_order - b.sort_order
  );
}

// Picks the main image for a card
function attachMainImage(row) {
  const { breed_images, ...breed } = row;
  return { ...breed, image: sortImages(breed_images)[0] ?? null };
}

// Featured breeds of one type ("dog" or "cat")
export async function getFeaturedBreeds(animalType, limit = 4) {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("breeds")
    .select(CARD_COLUMNS)
    .eq("animal_type", animalType)
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("popularity", { ascending: false })
    .order("name")
    .limit(limit);

  if (error) {
    console.error("getFeaturedBreeds failed:", error.message);
    return [];
  }
  return data.map(attachMainImage);
}

// Most popular breeds across dogs and cats
export async function getPopularBreeds(limit = 4) {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("breeds")
    .select(CARD_COLUMNS)
    .eq("is_published", true)
    .order("popularity", { ascending: false })
    .order("name")
    .limit(limit);

  if (error) {
    console.error("getPopularBreeds failed:", error.message);
    return [];
  }
  return data.map(attachMainImage);
}

// Number of published breeds: { dog: 2, cat: 2 }
export async function getBreedCounts() {
  const supabase = createPublicClient();

  async function countType(animalType) {
    const { count, error } = await supabase
      .from("breeds")
      .select("id", { count: "exact", head: true })
      .eq("animal_type", animalType)
      .eq("is_published", true);

    if (error) {
      console.error("getBreedCounts failed:", error.message);
      return 0;
    }
    return count ?? 0;
  }

  const [dog, cat] = await Promise.all([countType("dog"), countType("cat")]);
  return { dog, cat };
}

// One filtered, sorted page of breeds for the Dogs / Cats pages.
// "Load more" works by asking for page * PAGE_SIZE results from the start.
export async function getBreeds({ animalType, filters, pageSize = PAGE_SIZE }) {
  const supabase = createPublicClient();
  const page = filters.page ?? 1;

  let query = supabase
    .from("breeds")
    .select(CARD_COLUMNS, { count: "exact" })
    .eq("animal_type", animalType)
    .eq("is_published", true);

  if (filters.q) {
    // Escape characters that have a special meaning in a LIKE search
    const safeText = filters.q.replace(/[\\%_]/g, "\\$&");
    query = query.ilike("name", `%${safeText}%`);
  }
  if (filters.size) query = query.eq("size", filters.size);
  if (filters.energy) query = query.eq("energy_level", filters.energy);
  if (filters.grooming) query = query.eq("grooming_needs", filters.grooming);
  if (filters.coat) query = query.eq("coat_type", filters.coat);
  if (filters.temperament) {
    query = query.contains("temperament", [filters.temperament]);
  }

  if (filters.sort === "za") {
    query = query.order("name", { ascending: false });
  } else if (filters.sort === "popular") {
    query = query
      .order("popularity", { ascending: false })
      .order("name", { ascending: true });
  } else {
    query = query.order("name", { ascending: true });
  }

  query = query.range(0, page * pageSize - 1);

  const { data, count, error } = await query;

  if (error) {
    console.error("getBreeds failed:", error.message);
    return { breeds: [], total: 0, hasMore: false, error: true };
  }

  const breeds = data.map(attachMainImage);
  const total = count ?? breeds.length;

  return { breeds, total, hasMore: total > breeds.length, error: false };
}

// Every temperament word used by published breeds of one type (for the filter)
export async function getTemperamentOptions(animalType) {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("breeds")
    .select("temperament")
    .eq("animal_type", animalType)
    .eq("is_published", true);

  if (error) {
    console.error("getTemperamentOptions failed:", error.message);
    return [];
  }

  const unique = new Set();
  data.forEach((row) =>
    (row.temperament ?? []).forEach((trait) => {
      const clean = trait.trim().toLowerCase();
      if (clean) unique.add(clean);
    })
  );

  return [...unique].sort();
}

// ---------------------------------------------------------------------
// Detail pages
// ---------------------------------------------------------------------

// One published breed with all its images, or null if it doesn't exist.
// cache() makes sure the page and its metadata share a single database request.
export const getBreedBySlug = cache(async (animalType, slug) => {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("breeds")
    .select(DETAIL_COLUMNS)
    .eq("animal_type", animalType)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    // A real database problem is not the same as "breed not found"
    console.error("getBreedBySlug failed:", error.message);
    throw new Error("Could not load this breed. Please try again.");
  }
  if (!data) return null;

  const { breed_images, ...breed } = data;
  return { ...breed, images: sortImages(breed_images) };
});

// Breeds similar to this one: shared temperament words, same size, same energy
export async function getRelatedBreeds(breed, limit = 4) {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("breeds")
    .select(CARD_COLUMNS)
    .eq("animal_type", breed.animal_type)
    .eq("is_published", true)
    .neq("id", breed.id)
    .order("popularity", { ascending: false })
    .limit(30);

  if (error) {
    console.error("getRelatedBreeds failed:", error.message);
    return [];
  }

  const traits = new Set((breed.temperament ?? []).map((t) => t.toLowerCase()));

  return data
    .map((row) => {
      const shared = (row.temperament ?? []).filter((t) =>
        traits.has(t.toLowerCase())
      ).length;
      const score =
        shared * 2 +
        (row.size === breed.size ? 1 : 0) +
        (row.energy_level === breed.energy_level ? 1 : 0);
      return { row, score };
    })
    .sort((a, b) => b.score - a.score || b.row.popularity - a.row.popularity)
    .slice(0, limit)
    .map(({ row }) => attachMainImage(row));
}

// Slugs of all published breeds of one type (pre-builds the pages for speed)
export async function getPublishedBreedSlugs(animalType) {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("breeds")
    .select("slug")
    .eq("animal_type", animalType)
    .eq("is_published", true);

  if (error) {
    console.error("getPublishedBreedSlugs failed:", error.message);
    return [];
  }
  return data.map(({ slug }) => ({ slug }));
}