"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "../../../../lib/adminAuth";
import { SUPABASE_URL } from "../../../../lib/supabase/config";
import { BUCKET, MAX_IMAGES_PER_BREED } from "../../../../lib/adminImages";

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const UUID_PATTERN = new RegExp(`^${UUID}$`, "i");
const PATH_PATTERN = new RegExp(`^${UUID}/${UUID}\\.(jpg|png|webp)$`, "i");

const GENERIC = "Something went wrong. Please try again.";

function refreshSite() {
  revalidatePath("/", "layout");
}

// The path must be a well-formed file inside this breed's own folder
function isValidPath(breedId, path) {
  return (
    typeof path === "string" &&
    PATH_PATTERN.test(path) &&
    path.startsWith(`${breedId}/`)
  );
}

function publicUrl(path) {
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
}

// Saves a database row for a file the browser has already uploaded.
// The first image of a breed automatically becomes its main image.
export async function addBreedImage(breedId, storagePath, altText = "") {
  if (!UUID_PATTERN.test(breedId ?? "") || !isValidPath(breedId, storagePath)) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data: existing, error: loadError } = await supabase
    .from("breed_images")
    .select("sort_order, is_primary")
    .eq("breed_id", breedId);

  if (loadError) {
    console.error("addBreedImage (load) failed:", loadError.message);
    return { ok: false, message: GENERIC };
  }
  if (existing.length >= MAX_IMAGES_PER_BREED) {
    return {
      ok: false,
      message: `A breed can have at most ${MAX_IMAGES_PER_BREED} images.`,
    };
  }

  const nextOrder = existing.reduce((m, i) => Math.max(m, i.sort_order), -1) + 1;

  const { error } = await supabase.from("breed_images").insert({
    breed_id: breedId,
    storage_path: storagePath,
    image_url: publicUrl(storagePath),
    alt_text: String(altText).trim().slice(0, 200) || null,
    is_primary: !existing.some((i) => i.is_primary),
    sort_order: nextOrder,
  });

  if (error) {
    console.error("addBreedImage failed:", error.message);
    return { ok: false, message: "Could not save the image. Please try again." };
  }

  refreshSite();
  return { ok: true };
}

// Deletes the file from Storage first, then the row.
// If it was the main image, the next image is promoted.
export async function removeBreedImage(imageId) {
  if (!UUID_PATTERN.test(imageId ?? "")) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data: image, error: loadError } = await supabase
    .from("breed_images")
    .select("id, breed_id, storage_path, is_primary")
    .eq("id", imageId)
    .maybeSingle();

  if (loadError) {
    console.error("removeBreedImage (load) failed:", loadError.message);
    return { ok: false, message: GENERIC };
  }
  if (!image) return { ok: false, message: "Image not found." };

  const { error: storageError } = await supabase.storage
    .from(BUCKET)
    .remove([image.storage_path]);

  if (storageError) {
    console.error("removeBreedImage (storage) failed:", storageError.message);
    return { ok: false, message: "Could not remove the file. Please try again." };
  }

  const { data: deleted, error } = await supabase
    .from("breed_images")
    .delete()
    .eq("id", imageId)
    .select("id");

  if (error || !deleted || deleted.length === 0) {
    if (error) console.error("removeBreedImage failed:", error.message);
    return { ok: false, message: "Could not delete the image. Please try again." };
  }

  if (image.is_primary) {
    const { data: next } = await supabase
      .from("breed_images")
      .select("id")
      .eq("breed_id", image.breed_id)
      .order("sort_order", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (next) {
      await supabase
        .from("breed_images")
        .update({ is_primary: true })
        .eq("id", next.id);
    }
  }

  refreshSite();
  return { ok: true };
}

// Only one main image is allowed, so the old one is unset first
export async function setPrimaryImage(breedId, imageId) {
  if (!UUID_PATTERN.test(breedId ?? "") || !UUID_PATTERN.test(imageId ?? "")) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data: images, error: loadError } = await supabase
    .from("breed_images")
    .select("id, is_primary")
    .eq("breed_id", breedId);

  if (loadError) {
    console.error("setPrimaryImage (load) failed:", loadError.message);
    return { ok: false, message: GENERIC };
  }
  if (!images.some((i) => i.id === imageId)) {
    return { ok: false, message: "Image not found." };
  }

  const oldPrimary = images.find((i) => i.is_primary);
  if (oldPrimary?.id === imageId) return { ok: true };

  if (oldPrimary) {
    const { error } = await supabase
      .from("breed_images")
      .update({ is_primary: false })
      .eq("id", oldPrimary.id);
    if (error) {
      console.error("setPrimaryImage (unset) failed:", error.message);
      return { ok: false, message: GENERIC };
    }
  }

  const { error } = await supabase
    .from("breed_images")
    .update({ is_primary: true })
    .eq("id", imageId);

  if (error) {
    console.error("setPrimaryImage (set) failed:", error.message);
    // Put the old main image back so the breed is never left without one
    if (oldPrimary) {
      await supabase
        .from("breed_images")
        .update({ is_primary: true })
        .eq("id", oldPrimary.id);
    }
    return { ok: false, message: GENERIC };
  }

  refreshSite();
  return { ok: true };
}

// Saves a new order. orderedIds must be exactly the breed's image ids.
export async function reorderImages(breedId, orderedIds) {
  if (
    !UUID_PATTERN.test(breedId ?? "") ||
    !Array.isArray(orderedIds) ||
    !orderedIds.every((id) => UUID_PATTERN.test(id))
  ) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data: images, error: loadError } = await supabase
    .from("breed_images")
    .select("id")
    .eq("breed_id", breedId);

  if (loadError) {
    console.error("reorderImages (load) failed:", loadError.message);
    return { ok: false, message: GENERIC };
  }

  const known = new Set(images.map((i) => i.id));
  if (
    orderedIds.length !== known.size ||
    new Set(orderedIds).size !== known.size ||
    !orderedIds.every((id) => known.has(id))
  ) {
    return { ok: false, message: "The image list changed. Please reload the page." };
  }

  const results = await Promise.all(
    orderedIds.map((id, index) =>
      supabase.from("breed_images").update({ sort_order: index }).eq("id", id)
    )
  );
  const failed = results.find((r) => r.error);
  if (failed) {
    console.error("reorderImages failed:", failed.error.message);
    return { ok: false, message: "Could not save the new order." };
  }

  refreshSite();
  return { ok: true };
}

// Alt text improves accessibility and SEO
export async function updateImageAlt(imageId, altText) {
  if (!UUID_PATTERN.test(imageId ?? "")) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data, error } = await supabase
    .from("breed_images")
    .update({ alt_text: String(altText ?? "").trim().slice(0, 200) || null })
    .eq("id", imageId)
    .select("id");

  if (error || !data || data.length === 0) {
    if (error) console.error("updateImageAlt failed:", error.message);
    return { ok: false, message: "Could not save the description." };
  }

  refreshSite();
  return { ok: true };
}

// The browser has uploaded a NEW file. Point the existing row at it,
// then delete the old file.
export async function replaceBreedImage(imageId, newPath) {
  if (!UUID_PATTERN.test(imageId ?? "")) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data: image, error: loadError } = await supabase
    .from("breed_images")
    .select("id, breed_id, storage_path")
    .eq("id", imageId)
    .maybeSingle();

  if (loadError) {
    console.error("replaceBreedImage (load) failed:", loadError.message);
    return { ok: false, message: GENERIC };
  }
  if (!image) return { ok: false, message: "Image not found." };
  if (!isValidPath(image.breed_id, newPath)) {
    return { ok: false, message: "Invalid request." };
  }

  const { error } = await supabase
    .from("breed_images")
    .update({ storage_path: newPath, image_url: publicUrl(newPath) })
    .eq("id", imageId);

  if (error) {
    console.error("replaceBreedImage failed:", error.message);
    return { ok: false, message: "Could not replace the image. Please try again." };
  }

  const { error: oldError } = await supabase.storage
    .from(BUCKET)
    .remove([image.storage_path]);
  if (oldError) {
    // The swap worked; an orphaned old file is only wasted space
    console.error("replaceBreedImage (old file) failed:", oldError.message);
  }

  refreshSite();
  return { ok: true };
}