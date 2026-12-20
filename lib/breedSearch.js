import { createPublicClient } from "./supabase/public";

export const SEARCH_LIMIT = 48;

const CARD_COLUMNS = `
  id, animal_type, name, slug, short_description, size, temperament,
  lifespan_min_years, lifespan_max_years, energy_level, popularity,
  breed_images ( image_url, alt_text, is_primary, sort_order )
`;

// Picks the main image (primary first, otherwise the first by sort order)
function attachMainImage(row) {
  const { breed_images, ...breed } = row;
  const images = [...(breed_images ?? [])].sort(
    (a, b) =>
      Number(b.is_primary) - Number(a.is_primary) || a.sort_order - b.sort_order
  );
  return { ...breed, image: images[0] ?? null };
}

// Searches published dog AND cat breeds by name
export async function searchBreeds(rawQuery) {
  const q = String(rawQuery ?? "").trim().slice(0, 100);

  if (!q) {
    return { dogs: [], cats: [], total: 0, error: false };
  }

  const supabase = createPublicClient();
  // Escape characters that have a special meaning in a LIKE search
  const safeText = q.replace(/[\\%_]/g, "\\$&");

  const { data, error } = await supabase
    .from("breeds")
    .select(CARD_COLUMNS)
    .eq("is_published", true)
    .ilike("name", `%${safeText}%`)
    .order("name")
    .limit(SEARCH_LIMIT);

  if (error) {
    console.error("searchBreeds failed:", error.message);
    return { dogs: [], cats: [], total: 0, error: true };
  }

  const breeds = data.map(attachMainImage);

  return {
    dogs: breeds.filter((breed) => breed.animal_type === "dog"),
    cats: breeds.filter((breed) => breed.animal_type === "cat"),
    total: breeds.length,
    error: false,
  };
}