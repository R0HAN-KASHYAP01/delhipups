"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cat, Dog, ExternalLink, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import { useToast } from "./ToastProvider";
import { setBreedFlag, deleteBreed } from "../../app/admin/(panel)/breeds/actions";
import { getBreedPath } from "../../lib/breedUtils";
import Button from "../ui/Button";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function Switch({ checked, onChange, disabled, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition disabled:opacity-50 ${
        checked ? "bg-sage-500" : "bg-ink/20"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow transition ${
          checked ? "translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

function ConfirmDelete({ breed, busy, onCancel, onConfirm }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
      onKeyDown={(e) => e.key === "Escape" && !busy && onCancel()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-desc"
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
      >
        <h2 id="delete-title" className="font-display text-xl font-semibold">
          Delete {breed.name}?
        </h2>
        <p id="delete-desc" className="mt-2 text-sm text-muted">
          This permanently removes the breed and all of its images from the
          site and from storage. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" size="sm" onClick={onCancel} disabled={busy} autoFocus>
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={onConfirm}
            disabled={busy}
            className="bg-red-600 hover:bg-red-700"
          >
            {busy && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
            {busy ? "Deleting…" : "Delete breed"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function BreedTable({ breeds }) {
  const toast = useToast();
  const [isPending, startTransition] = useTransition();
  const [busyId, setBusyId] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  function toggle(breed, field) {
    const next = !breed[field];
    setBusyId(breed.id);
    startTransition(async () => {
      const result = await setBreedFlag(breed.id, field, next);
      if (result.ok) {
        toast.success(
          field === "is_published"
            ? `${breed.name} ${next ? "published" : "moved to drafts"}.`
            : `${breed.name} ${next ? "marked as featured" : "removed from featured"}.`
        );
      } else {
        toast.error(result.message);
      }
      setBusyId(null);
    });
  }

  function confirmDelete() {
    const breed = toDelete;
    setBusyId(breed.id);
    startTransition(async () => {
      const result = await deleteBreed(breed.id);
      if (result.ok) {
        toast.success(`${breed.name} deleted.`);
        setToDelete(null);
      } else {
        toast.error(result.message);
      }
      setBusyId(null);
    });
  }

  return (
    <>
      <div className="overflow-x-auto rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-ink/10 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">Breed</th>
              <th scope="col" className="px-3 py-3 font-medium">Added</th>
              <th scope="col" className="px-3 py-3 font-medium">Featured</th>
              <th scope="col" className="px-3 py-3 font-medium">Published</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {breeds.map((breed) => {
              const TypeIcon = breed.animal_type === "cat" ? Cat : Dog;
              const rowBusy = isPending && busyId === breed.id;

              return (
                <tr key={breed.id} className={rowBusy ? "opacity-60" : ""}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-brand-50">
                        {breed.image ? (
                          <Image
                            src={breed.image.image_url}
                            alt=""
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-brand-500/50">
                            <TypeIcon size={20} aria-hidden="true" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/admin/breeds/${breed.id}/edit`}
                          className="block truncate font-medium hover:text-brand-700"
                        >
                          {breed.name}
                        </Link>
                        <p className="flex items-center gap-1 text-xs capitalize text-muted">
                          <TypeIcon size={12} aria-hidden="true" />
                          {breed.animal_type}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-muted">
                    {dateFormat.format(new Date(breed.created_at))}
                  </td>
                  <td className="px-3 py-3">
                    <Switch
                      checked={breed.is_featured}
                      disabled={isPending}
                      onChange={() => toggle(breed, "is_featured")}
                      label={`Featured: ${breed.name}`}
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={breed.is_published}
                        disabled={isPending}
                        onChange={() => toggle(breed, "is_published")}
                        label={`Published: ${breed.name}`}
                      />
                      <span className="text-xs text-muted">
                        {breed.is_published ? "Live" : "Draft"}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {breed.is_published && (
                        <Link
                          href={getBreedPath(breed)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${breed.name} on the site`}
                          title="View on site"
                          className="rounded-full p-2 text-muted transition hover:bg-cream hover:text-ink"
                        >
                          <ExternalLink size={16} aria-hidden="true" />
                        </Link>
                      )}
                      <Link
                        href={`/admin/breeds/${breed.id}/preview`}
                        aria-label={`Preview ${breed.name}`}
                        title="Preview"
                        className="rounded-full p-2 text-muted transition hover:bg-cream hover:text-ink"
                      >
                        <Eye size={16} aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/admin/breeds/${breed.id}/edit`}
                        aria-label={`Edit ${breed.name}`}
                        title="Edit"
                        className="rounded-full p-2 text-muted transition hover:bg-cream hover:text-ink"
                      >
                        <Pencil size={16} aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setToDelete(breed)}
                        disabled={isPending}
                        aria-label={`Delete ${breed.name}`}
                        title="Delete"
                        className="rounded-full p-2 text-muted transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {toDelete && (
        <ConfirmDelete
          breed={toDelete}
          busy={isPending}
          onCancel={() => setToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </>
  );
}