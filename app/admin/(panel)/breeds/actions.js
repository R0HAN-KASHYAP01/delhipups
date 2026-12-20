"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "../../../../lib/adminAuth";
import { validateBreedInput } from "../../../../lib/breedForm";

const FLAGS = ["is_featured", "is_published"];
const BUCKET = "breed-images";

// Public pages read breeds, so refresh them after any change
function refreshSite() {
  revalidatePath("/", "layout");
}

// Turns a database error from an insert/update into a friendly result
function saveFailure(error, values) {
  // 23505 = unique violation: the (animal_type, slug) pair already exists
  if (error.code === "23505") {
    return {
      ok: false,
      errors: {
        slug: `A ${values.animal_type} with this slug already exists. Choose a different slug.`,
      },
      message: "That slug is already in use.",
    };
  }
  console.error("Saving breed failed:", error.message);
  return {
    ok: false,
    errors: {},
    message: "Could not save the breed. Please try again.",
  };
}

// Creates a breed and returns its id so the form can open the edit page
export async function createBreed(input) {
  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, errors: {}, message: authError };

  const { values, errors } = validateBreedInput(input);
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  const { data, error } = await supabase
    .from("breeds")
    .insert(values)
    .select("id")
    .single();

  if (error) return saveFailure(error, values);

  refreshSite();
  return { ok: true, id: data.id };
}

// Saves changes to an existing breed
export async function updateBreed(id, input) {
  if (!id) return { ok: false, errors: {}, message: "Invalid request." };

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, errors: {}, message: authError };

  const { values, errors } = validateBreedInput(input);
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  const { data, error } = await supabase
    .from("breeds")
    .update(values)
    .eq("id", id)
    .select("id");

  if (error) return saveFailure(error, values);
  if (!data || data.length === 0) {
    return {
      ok: false,
      errors: {},
      message: "Breed not found, or you are not allowed to change it.",
    };
  }

  refreshSite();
  return { ok: true, id };
}

// Switches Featured or Published on one breed
export async function setBreedFlag(id, field, value) {
  if (!FLAGS.includes(field) || typeof value !== "boolean" || !id) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data, error } = await supabase
    .from("breeds")
    .update({ [field]: value })
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("setBreedFlag failed:", error.message);
    return { ok: false, message: "Could not update the breed. Please try again." };
  }
  // RLS can silently match zero rows, so check that something changed
  if (!data || data.length === 0) {
    return { ok: false, message: "Breed not found, or you are not allowed to change it." };
  }

  refreshSite();
  return { ok: true };
}

// Deletes a breed AND its image files in Storage
// (the breed_images rows are removed automatically by the database)
export async function deleteBreed(id) {
  if (!id) return { ok: false, message: "Invalid request." };

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data: images, error: imagesError } = await supabase
    .from("breed_images")
    .select("storage_path")
    .eq("breed_id", id);

  if (imagesError) {
    console.error("deleteBreed (load images) failed:", imagesError.message);
    return { ok: false, message: "Could not delete the breed. Please try again." };
  }

  const paths = (images ?? []).map((i) => i.storage_path).filter(Boolean);

  if (paths.length > 0) {
    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove(paths);

    if (storageError) {
      console.error("deleteBreed (storage) failed:", storageError.message);
      return {
        ok: false,
        message: "Could not remove the image files, so the breed was kept. Please try again.",
      };
    }
  }

  const { data, error } = await supabase
    .from("breeds")
    .delete()
    .eq("id", id)
    .select("id");

  if (error || !data || data.length === 0) {
    if (error) console.error("deleteBreed failed:", error.message);
    return { ok: false, message: "Could not delete the breed. Please try again." };
  }

  refreshSite();
  return { ok: true };
}