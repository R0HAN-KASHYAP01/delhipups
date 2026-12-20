"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Loader2,
  RefreshCw,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "./ToastProvider";
import { createClient } from "../../lib/supabase/client";
import { SUPABASE_URL, SUPABASE_KEY } from "../../lib/supabase/config";
import {
  BUCKET,
  MAX_IMAGES_PER_BREED,
  buildStoragePath,
  validateImageFile,
} from "../../lib/adminImages";
import {
  addBreedImage,
  removeBreedImage,
  setPrimaryImage,
  reorderImages,
  updateImageAlt,
  replaceBreedImage,
} from "../../app/admin/(panel)/breeds/image-actions";

// Uploads straight from the browser to Supabase Storage.
// XMLHttpRequest is used because it reports upload progress; the request is
// the same one supabase-js sends (multipart form, signed in as the admin).
async function uploadToStorage(file, path, onProgress) {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const body = new FormData();
  body.append("cacheControl", "31536000");
  body.append("", file);

  await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`);
    xhr.setRequestHeader("Authorization", `Bearer ${session.access_token}`);
    xhr.setRequestHeader("apikey", SUPABASE_KEY);
    xhr.setRequestHeader("x-upsert", "false");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) return resolve();
      let message = "Upload failed. Please try again.";
      try {
        message = JSON.parse(xhr.responseText).message || message;
      } catch {
        // keep the generic message
      }
      reject(new Error(message));
    };
    xhr.onerror = () =>
      reject(new Error("Network error. Check your connection and try again."));
    xhr.send(body);
  });
}

// Removes a file that was uploaded but never saved in the database
async function discardUpload(path) {
  const { error } = await createClient().storage.from(BUCKET).remove([path]);
  if (error) console.error("Cleanup of unsaved upload failed:", error.message);
}

const smallButton =
  "inline-flex items-center justify-center rounded-full p-2 text-muted transition hover:bg-cream hover:text-ink disabled:pointer-events-none disabled:opacity-30";

function AltTextInput({ image, disabled, onSave }) {
  return (
    <>
      <label htmlFor={`alt-${image.id}`} className="sr-only">
        Image description (alt text)
      </label>
      <input
        id={`alt-${image.id}`}
        type="text"
        defaultValue={image.alt_text ?? ""}
        maxLength={200}
        disabled={disabled}
        placeholder="Describe the image (alt text)"
        onBlur={(event) => {
          const value = event.target.value.trim();
          if (value !== (image.alt_text ?? "")) onSave(image, value);
        }}
        className="w-full rounded-lg bg-white px-3 py-2 text-xs ring-1 ring-ink/15 placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
    </>
  );
}

export default function ImageManager({ breedId, breedName, images }) {
  const router = useRouter();
  const toast = useToast();

  const fileInputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const replaceTargetRef = useRef(null);

  const [uploads, setUploads] = useState([]); // files currently uploading or failed
  const [isUploading, setIsUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busyId, setBusyId] = useState(null); // image being changed
  const [replaceProgress, setReplaceProgress] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const anyBusy = isUploading || busyId !== null;
  const slotsLeft = MAX_IMAGES_PER_BREED - images.length;

  function patchUpload(id, changes) {
    setUploads((list) =>
      list.map((item) => (item.id === id ? { ...item, ...changes } : item))
    );
  }

  function dropUpload(id) {
    setUploads((list) => {
      const item = list.find((u) => u.id === id);
      if (item) URL.revokeObjectURL(item.preview);
      return list.filter((u) => u.id !== id);
    });
  }

  // ---------- Upload new images ----------
  async function handleFiles(fileList) {
    const files = Array.from(fileList ?? []);
    if (files.length === 0 || anyBusy) return;

    if (slotsLeft <= 0) {
      toast.error(`A breed can have at most ${MAX_IMAGES_PER_BREED} images.`);
      return;
    }

    const accepted = [];
    for (const file of files) {
      const problem = validateImageFile(file);
      if (problem) toast.error(problem);
      else accepted.push(file);
    }
    if (accepted.length > slotsLeft) {
      toast.info(
        `Only ${slotsLeft} more image${slotsLeft === 1 ? "" : "s"} fit, so the rest were skipped.`
      );
    }
    const queue = accepted.slice(0, slotsLeft);
    if (queue.length === 0) return;

    const items = queue.map((file) => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
      progress: 0,
      error: "",
    }));
    setUploads((list) => [...list, ...items]);
    setIsUploading(true);

    // One at a time keeps the order and the "first image is main" rule reliable
    let saved = 0;
    for (const item of items) {
      const path = buildStoragePath(breedId, item.file);
      try {
        await uploadToStorage(item.file, path, (progress) =>
          patchUpload(item.id, { progress })
        );
      } catch (err) {
        patchUpload(item.id, { error: err.message, progress: 0 });
        continue;
      }

      patchUpload(item.id, { progress: 100 });
      const result = await addBreedImage(breedId, path, "");
      if (!result.ok) {
        await discardUpload(path);
        patchUpload(item.id, { error: result.message, progress: 0 });
        continue;
      }

      saved += 1;
      dropUpload(item.id);
      router.refresh();
    }

    setIsUploading(false);
    if (saved > 0) {
      toast.success(`${saved} image${saved === 1 ? "" : "s"} uploaded.`);
    }
  }

  // ---------- Replace one image ----------
  function startReplace(image) {
    replaceTargetRef.current = image;
    replaceInputRef.current?.click();
  }

  async function handleReplaceFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    const image = replaceTargetRef.current;
    if (!file || !image || anyBusy) return;

    const problem = validateImageFile(file);
    if (problem) {
      toast.error(problem);
      return;
    }

    setBusyId(image.id);
    setReplaceProgress(0);
    const path = buildStoragePath(breedId, file);

    try {
      await uploadToStorage(file, path, setReplaceProgress);
    } catch (err) {
      toast.error(err.message);
      setBusyId(null);
      setReplaceProgress(null);
      return;
    }

    const result = await replaceBreedImage(image.id, path);
    if (!result.ok) {
      await discardUpload(path);
      toast.error(result.message);
    } else {
      toast.success("Image replaced.");
      router.refresh();
    }
    setBusyId(null);
    setReplaceProgress(null);
  }

  // ---------- Other changes ----------
  async function run(imageId, action, successMessage) {
    if (anyBusy) return;
    setBusyId(imageId);
    const result = await action();
    if (result.ok) {
      if (successMessage) toast.success(successMessage);
      router.refresh();
    } else {
      toast.error(result.message);
    }
    setBusyId(null);
    setConfirmId(null);
  }

  function move(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const ids = images.map((i) => i.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    run(images[index].id, () => reorderImages(breedId, ids), "");
  }

  async function saveAlt(image, value) {
    const result = await updateImageAlt(image.id, value);
    if (result.ok) {
      toast.success("Description saved.");
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  return (
    <section
      aria-labelledby="images-heading"
      className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="images-heading" className="font-display text-xl font-semibold">
          Images
        </h2>
        <p className="text-sm text-muted">
          {images.length} of {MAX_IMAGES_PER_BREED} used
        </p>
      </div>
      <p className="mt-1 text-sm text-muted">
        JPG, PNG or WebP, up to 5 MB each. The image marked “Main” is the one
        shown on breed cards. Changes here save immediately.
      </p>

      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!anyBusy) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`mt-5 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-8 text-center transition ${
          dragging ? "border-brand-500 bg-brand-50" : "border-ink/15 bg-cream/60"
        }`}
      >
        <ImagePlus size={28} className="text-brand-600" aria-hidden="true" />
        <p className="text-sm">
          Drag images here, or{" "}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={anyBusy || slotsLeft <= 0}
            className="font-semibold text-brand-600 underline-offset-2 hover:underline disabled:opacity-50"
          >
            choose files
          </button>
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          aria-label="Choose images to upload"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <input
          ref={replaceInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          aria-label="Choose a replacement image"
          onChange={handleReplaceFile}
        />
      </div>

      {/* In-progress and failed uploads */}
      {uploads.length > 0 && (
        <ul className="mt-5 space-y-3" aria-live="polite">
          {uploads.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-2xl bg-cream/60 p-3 ring-1 ring-ink/5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.preview}
                alt=""
                className="h-14 w-14 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.name}</p>
                {item.error ? (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-brand-700">
                    <AlertCircle size={12} aria-hidden="true" />
                    {item.error}
                  </p>
                ) : (
                  <div className="mt-2">
                    <div
                      role="progressbar"
                      aria-label={`Uploading ${item.name}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={item.progress}
                      className="h-2 overflow-hidden rounded-full bg-ink/10"
                    >
                      <div
                        className="h-full rounded-full bg-brand-500 transition-all"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {item.progress >= 100 ? "Saving…" : `${item.progress}%`}
                    </p>
                  </div>
                )}
              </div>
              {item.error && (
                <button
                  type="button"
                  onClick={() => dropUpload(item.id)}
                  aria-label={`Dismiss ${item.name}`}
                  className={smallButton}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Saved images */}
      {images.length === 0 && uploads.length === 0 ? (
        <p className="mt-6 text-sm text-muted">
          No images yet. The first one you upload becomes the main image.
        </p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => {
            const busy = busyId === image.id;
            const confirming = confirmId === image.id;

            return (
              <li
                key={image.id}
                className={`flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10 ${
                  busy ? "opacity-70" : ""
                }`}
              >
                <div className="relative aspect-[4/3] bg-brand-50">
                  <Image
                    src={image.image_url}
                    alt={image.alt_text || `${breedName} image ${index + 1}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 100vw"
                    className="object-cover"
                  />
                  {image.is_primary && (
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-xs font-medium text-white shadow">
                      <Star size={12} aria-hidden="true" />
                      Main
                    </span>
                  )}
                  {busy && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/70">
                      <Loader2 size={24} className="animate-spin text-brand-600" aria-hidden="true" />
                      {replaceProgress !== null && (
                        <span className="text-xs font-medium">{replaceProgress}%</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-3 p-3">
                  <AltTextInput
                    key={`${image.id}-${image.alt_text ?? ""}`}
                    image={image}
                    disabled={anyBusy}
                    onSave={saveAlt}
                  />

                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => move(index, -1)}
                        disabled={anyBusy || index === 0}
                        aria-label={`Move image ${index + 1} earlier`}
                        className={smallButton}
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => move(index, 1)}
                        disabled={anyBusy || index === images.length - 1}
                        aria-label={`Move image ${index + 1} later`}
                        className={smallButton}
                      >
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          run(
                            image.id,
                            () => setPrimaryImage(breedId, image.id),
                            "Main image updated."
                          )
                        }
                        disabled={anyBusy || image.is_primary}
                        aria-label={`Make image ${index + 1} the main image`}
                        title="Set as main"
                        className={smallButton}
                      >
                        <Star size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => startReplace(image)}
                        disabled={anyBusy}
                        aria-label={`Replace image ${index + 1}`}
                        title="Replace file"
                        className={smallButton}
                      >
                        <RefreshCw size={16} aria-hidden="true" />
                      </button>
                    </div>

                    {confirming ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            run(image.id, () => removeBreedImage(image.id), "Image deleted.")
                          }
                          disabled={anyBusy}
                          className="rounded-full bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(null)}
                          disabled={anyBusy}
                          className="rounded-full px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-cream"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmId(image.id)}
                        disabled={anyBusy}
                        aria-label={`Delete image ${index + 1}`}
                        className={`${smallButton} hover:!bg-red-50 hover:!text-red-600`}
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}