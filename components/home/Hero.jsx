import Image from "next/image";
import { Cat, Dog, Search } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

function HeroTile({ breed, icon: Icon, tone, className = "" }) {
  const tones = {
    brand: "bg-brand-100 text-brand-600/50",
    sage: "bg-sage-100 text-sage-700/50",
  };

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] shadow-md ${tones[tone]} ${className}`}
    >
      {breed?.image ? (
        <Image
          src={breed.image.image_url}
          alt={breed.image.alt_text || `${breed.name} ${breed.animal_type}`}
          fill
          sizes="(min-width: 1024px) 22vw, 45vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Icon size={72} aria-hidden="true" />
        </div>
      )}

      {breed && (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink shadow-sm">
          {breed.name}
        </span>
      )}
    </div>
  );
}

export default function Hero({ dogBreed, catBreed, counts }) {
  return (
    <section className="overflow-hidden py-12 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="inline-flex items-center rounded-full bg-brand-100 px-4 py-1 text-sm font-medium text-brand-700">
            Dog &amp; cat breed guide
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Find the breed that fits your life.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Explore detailed profiles of dog and cat breeds: temperament,
            energy, grooming and care needs, so you can understand what life
            together really looks like.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/dogs" size="lg">
              <Dog size={20} aria-hidden="true" />
              Explore Dogs
            </Button>
            <Button href="/cats" variant="secondary" size="lg">
              <Cat size={20} aria-hidden="true" />
              Explore Cats
            </Button>
          </div>

          <form
            action="/search"
            method="get"
            role="search"
            className="mt-8 flex max-w-md items-center gap-2 rounded-full bg-white p-1.5 shadow-sm ring-1 ring-ink/10"
          >
            <label htmlFor="hero-search" className="sr-only">
              Search breeds
            </label>
            <Search
              size={18}
              aria-hidden="true"
              className="ml-3 shrink-0 text-muted"
            />
            <input
              id="hero-search"
              name="q"
              type="search"
              placeholder="Search a breed, e.g. Siamese"
              className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
            <Button type="submit" size="sm">
              Search
            </Button>
          </form>

          <dl className="mt-10 flex gap-10">
            <div>
              <dd className="font-display text-3xl font-semibold">
                {counts.dog}
              </dd>
              <dt className="text-sm text-muted">Dog breeds</dt>
            </div>
            <div>
              <dd className="font-display text-3xl font-semibold">
                {counts.cat}
              </dd>
              <dt className="text-sm text-muted">Cat breeds</dt>
            </div>
          </dl>
        </div>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <HeroTile
              breed={dogBreed}
              icon={Dog}
              tone="brand"
              className="aspect-[3/4]"
            />
            <HeroTile
              breed={catBreed}
              icon={Cat}
              tone="sage"
              className="mt-10 aspect-[3/4]"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}