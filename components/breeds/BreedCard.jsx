import Link from "next/link";
import Image from "next/image";
import { Cat, Dog, ArrowRight } from "lucide-react";
import { getBreedPath, formatLifespan } from "../../lib/breedUtils";

export default function BreedCard({ breed }) {
  const TypeIcon = breed.animal_type === "cat" ? Cat : Dog;
  const lifespan = formatLifespan(
    breed.lifespan_min_years,
    breed.lifespan_max_years
  );
  const temperament = (breed.temperament ?? []).slice(0, 3);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lg has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
        {breed.image ? (
          <Image
            src={breed.image.image_url}
            alt={breed.image.alt_text || `${breed.name} ${breed.animal_type}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-500/50">
            <TypeIcon size={56} aria-hidden="true" />
          </div>
        )}

        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium capitalize text-ink shadow-sm">
          <TypeIcon size={14} aria-hidden="true" />
          {breed.animal_type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold">
          <Link
            href={getBreedPath(breed)}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {breed.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-muted">
          {breed.short_description}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">Size</dt>
            <dd className="font-medium capitalize">{breed.size}</dd>
          </div>
          {lifespan && (
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">
                Lifespan
              </dt>
              <dd className="font-medium">{lifespan}</dd>
            </div>
          )}
        </dl>

        {temperament.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Temperament">
            {temperament.map((trait) => (
              <li
                key={trait}
                className="rounded-full bg-sage-100 px-3 py-1 text-xs font-medium capitalize text-sage-700"
              >
                {trait}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition group-hover:gap-2">
            View Details
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}