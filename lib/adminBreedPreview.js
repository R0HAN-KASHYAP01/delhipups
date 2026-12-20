import { createClient } from "./supabase/server";

// One breed (published or not) with all its images, in the same shape that
// getBreedBySlug() returns for the public pages. Runs as the logged-in admin.
export async function getBreedForPreview(id) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("breeds")
    .select(
      `*, breed_images ( id, image_url, alt_text, is_primary, sort_order )`
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getBreedForPreview failed:", error.message);
    throw new Error("Could not load this breed. Please try again.");
  }
  if (!data) return null;

  const { breed_images, ...breed } = data;
  const images = [...(breed_images ?? [])].sort(
    (a, b) =>
      Number(b.is_primary) - Number(a.is_primary) || a.sort_order - b.sort_order
  );

  return { ...breed, images };
}