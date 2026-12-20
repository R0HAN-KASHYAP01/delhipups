import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import BreedForm from "../../../../../components/admin/BreedForm";

export const metadata = { title: "Add breed" };

export default function NewBreedPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/admin/breeds"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted transition hover:text-ink"
      >
        <ChevronLeft size={16} aria-hidden="true" />
        Back to breeds
      </Link>
      <h1 className="mt-3 font-display text-3xl font-semibold">Add a breed</h1>
      <p className="mt-1 text-sm text-muted">
        Fields marked * are required. You can add images right after saving.
      </p>

      <div className="mt-8">
        <BreedForm mode="create" />
      </div>
    </div>
  );
}