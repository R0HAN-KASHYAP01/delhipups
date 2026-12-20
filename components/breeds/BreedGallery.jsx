"use client";

import { useState } from "react";
import Image from "next/image";
import { Cat, Dog, ChevronLeft, ChevronRight } from "lucide-react";

export default function BreedGallery({ images, name, animalType }) {
  const [active, setActive] = useState(0);
  const TypeIcon = animalType === "cat" ? Cat : Dog;

  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-3xl bg-brand-50 text-brand-500/60">
        <TypeIcon size={72} aria-hidden="true" />
        <p className="text-sm font-medium text-muted">Photos coming soon</p>
      </div>
    );
  }

  const current = images[active];
  const total = images.length;

  function go(step) {
    setActive((index) => (index + step + total) % total);
  }

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-50 shadow-sm ring-1 ring-ink/5">
        <Image
          key={current.id}
          src={current.image_url}
          alt={current.alt_text || `${name} photo ${active + 1} of ${total}`}
          fill
          priority={active === 0}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow transition hover:bg-white"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow transition hover:bg-white"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white"
            >
              {active + 1} / {total}
            </p>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto pb-1" aria-label="Photo thumbnails">
          {images.map((image, index) => (
            <li key={image.id} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show photo ${index + 1} of ${total}`}
                aria-current={index === active ? "true" : undefined}
                className={`relative block h-16 w-20 overflow-hidden rounded-xl ring-2 transition ${
                  index === active
                    ? "ring-brand-500"
                    : "opacity-70 ring-transparent hover:opacity-100"
                }`}
              >
                <Image
                  src={image.image_url}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}