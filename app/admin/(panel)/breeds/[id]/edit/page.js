import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ExternalLink, Eye } from "lucide-react";
import { createClient } from "../../../../../../lib/supabase/server";
import { breedToFormValues } from "../../../../../../lib/breedForm";
import { getBreedPath } from "../../../../../../lib/breedUtils";
import BreedForm from "../../../../../../components/admin/BreedForm";
import ImageManager from "../../../../../../components/admin/ImageManager";

export const metadata = { title: "Edit breed" };

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function EditBreedPage({ params }) {
  const { id } = await params;
  if (!UUID_PATTERN.test(id)) notFound();

  const supabase = await createClient();

  const [breedResult, imagesResult] = await Promise.all([
    supabase.from("breeds").select("*").eq("id", id).maybeSingle(),
    supabase
      .from("breed_images")
      .select("id, image_url, alt_text, is_primary, sort_order")
      .eq("breed_id", id)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  const { data: breed, error } = breedResult;

  if (error) {
    console.error("Edit page load failed:", error.message);
    throw new Error("Could not load this breed. Please try again.");
  }
  if (!breed) notFound();

  if (imagesResult.error) {
    console.error("Edit page images failed:", imagesResult.error.message);
    throw new Error("Could not load this breed's images. Please try again.");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/admin/breeds"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted transition hover:text-ink"
      >
        <ChevronLeft size={16} aria-hidden="true" />
        Back to breeds
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">{breed.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {breed.is_published ? "Published" : "Draft"} ·{" "}
            <span className="capitalize">{breed.animal_type}</span>
            {breed.is_sample && " · Sample data"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/admin/breeds/${breed.id}/preview`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            <Eye size={14} aria-hidden="true" />
            Preview
          </Link>
          {breed.is_published && (
            <Link
              href={getBreedPath(breed)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View on site <ExternalLink size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        <ImageManager
          breedId={breed.id}
          breedName={breed.name}
          images={imagesResult.data ?? []}
        />
        <BreedForm
          mode="edit"
          breedId={breed.id}
          initialValues={breedToFormValues(breed)}
        />
      </div>
    </div>
  );
}