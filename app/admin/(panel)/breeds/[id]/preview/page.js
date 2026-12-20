import Link from "next/link";
import { notFound } from "next/navigation";
import { Eye, Pencil } from "lucide-react";
import { getBreedForPreview } from "../../../../../../lib/adminBreedPreview";
import BreedDetail from "../../../../../../components/breeds/BreedDetail";

export const metadata = {
  title: "Breed preview",
  robots: { index: false, follow: false },
};

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function BreedPreviewPage({ params }) {
  const { id } = await params;
  if (!UUID_PATTERN.test(id)) notFound();

  const breed = await getBreedForPreview(id);
  if (!breed) notFound();

  return (
    <div className="-mx-4 -my-8 sm:-mx-8">
      <div
        role="status"
        className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 bg-brand-50 px-4 py-3 sm:px-8"
      >
        <p className="flex items-center gap-2 text-sm font-medium text-brand-700">
          <Eye size={16} aria-hidden="true" />
          {breed.is_published
            ? "Preview of the live page. Previews do not count as views."
            : "Draft preview. This breed is hidden from the public site."}
        </p>
        <Link
          href={`/admin/breeds/${breed.id}/edit`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
        >
          <Pencil size={14} aria-hidden="true" />
          Back to editing
        </Link>
      </div>

      <BreedDetail breed={breed} preview />
    </div>
  );
}