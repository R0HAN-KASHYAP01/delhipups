import Link from "next/link";
import {
  Activity,
  Scissors,
  GraduationCap,
  Wind,
  Users,
  Building2,
  Ruler,
  Weight,
  Hourglass,
  Maximize2,
  MapPin,
  Dumbbell,
  HeartPulse,
  ChevronRight,
  Cat,
  Dog,
} from "lucide-react";
import { getRelatedBreeds } from "../../lib/breeds";
import { formatLifespan, formatRange } from "../../lib/breedUtils";
import { toLabel } from "../../lib/breedFilters";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import BreedCard from "./BreedCard";
import BreedGallery from "./BreedGallery";
import BreedFaq from "./BreedFaq";
import LevelMeter from "./LevelMeter";
import BreedViewTracker from "./BreedViewTracker";
import WhatsAppButton from "./WhatsAppButton";
const meters = [
  { key: "energy_level", label: "Energy level", icon: Activity },
  { key: "grooming_needs", label: "Grooming needs", icon: Scissors },
  { key: "trainability", label: "Trainability", icon: GraduationCap },
  { key: "shedding_level", label: "Shedding", icon: Wind },
  { key: "family_friendliness", label: "Family friendliness", icon: Users },
  { key: "apartment_suitability", label: "Apartment suitability", icon: Building2 },
];

const familyText = {
  high: "Generally an excellent match for families with children. As with any pet, young children should always be supervised.",
  moderate:
    "Can do well in families, especially with older or respectful children and good early socialization. Supervision is recommended.",
  low: "Often better suited to adult households or families with older children. Careful introductions and supervision are important.",
};

const apartmentText = {
  high: "Adapts well to apartment living, as long as its daily exercise and attention needs are met.",
  moderate:
    "Can live in an apartment if you commit to regular exercise and outings, though extra space helps.",
  low: "Usually happiest with plenty of space, and is not an ideal fit for small apartments.",
};

function Section({ id, title, children }) {
  return (
    <section
      aria-labelledby={id}
      className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-8"
    >
      <h2 id={id} className="font-display text-2xl font-semibold">
        {title}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

// Splits text on blank lines into paragraphs
function Paragraphs({ text }) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph, index) => (
      <p key={index} className="whitespace-pre-line">
        {paragraph}
      </p>
    ));
}

function Stat({ icon: Icon, label, value }) {
  if (!value) return null;

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
      <Icon size={20} aria-hidden="true" className="text-brand-600" />
      <dt className="mt-2 text-xs uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold">{value}</dd>
    </div>
  );
}

function FitRow({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-semibold text-ink">{title}</h3>
        <p className="mt-1">{text}</p>
      </div>
    </div>
  );
}

export default async function BreedDetail({ breed, preview = false }) {
  const related = await getRelatedBreeds(breed, 4);

  const isCat = breed.animal_type === "cat";
  const typeWord = isCat ? "cat" : "dog";
  const listPath = isCat ? "/cats" : "/dogs";
  const listLabel = isCat ? "Cats" : "Dogs";
  const TypeIcon = isCat ? Cat : Dog;

  const height = formatRange(breed.height_min_cm, breed.height_max_cm, "cm");
  const weight = formatRange(breed.weight_min_kg, breed.weight_max_kg, "kg");
  const lifespan = formatLifespan(
    breed.lifespan_min_years,
    breed.lifespan_max_years
  );
  const temperament = breed.temperament ?? [];
  const activeMeters = meters.filter((meter) => breed[meter.key]);

  let physicalSummary = `${breed.name} is a ${breed.size} ${typeWord} breed.`;
  if (height || weight) {
    const parts = [];
    if (height) parts.push(`stand ${height} tall`);
    if (weight) parts.push(`weigh ${weight}`);
    physicalSummary += ` Adults typically ${parts.join(" and ")}.`;
  }

  const showPhysical = breed.coat_type || breed.shedding_level;
  const showFit = breed.family_friendliness || breed.apartment_suitability;

  return (
    <>
      {!preview && <BreedViewTracker breedId={breed.id} />}

      {/* Top: breadcrumb, gallery, summary */}
      <section className="py-8 lg:py-12">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              <li>
                <Link href="/" className="transition hover:text-brand-600">
                  Home
                </Link>
              </li>
              <ChevronRight size={14} aria-hidden="true" />
              <li>
                <Link href={listPath} className="transition hover:text-brand-600">
                  {listLabel}
                </Link>
              </li>
              <ChevronRight size={14} aria-hidden="true" />
              <li aria-current="page" className="font-medium text-ink">
                {breed.name}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
            <BreedGallery
              images={breed.images}
              name={breed.name}
              animalType={breed.animal_type}
            />

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold capitalize text-brand-700">
                <TypeIcon size={14} aria-hidden="true" />
                {typeWord} breed
              </span>
              <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
                {breed.name}
              </h1>
              <p className="mt-4 text-lg text-muted">{breed.short_description}</p>

              {temperament.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Temperament">
                  {temperament.map((trait) => (
                    <li
                      key={trait}
                      className="rounded-full bg-sage-100 px-3 py-1 text-sm font-medium capitalize text-sage-700"
                    >
                      {trait}
                    </li>
                  ))}
                </ul>
              )}

              <dl className="mt-8 grid grid-cols-2 gap-4">
                <Stat icon={Maximize2} label="Size" value={toLabel(breed.size)} />
                <Stat icon={Hourglass} label="Lifespan" value={lifespan} />
                <Stat icon={Ruler} label="Height" value={height} />
                <Stat icon={Weight} label="Weight" value={weight} />
              </dl>

              <div className="mt-8">
                <WhatsAppButton breed={breed} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main content + care sidebar */}
      <Container className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {breed.full_description && (
            <Section id="overview-title" title="Overview">
              <Paragraphs text={breed.full_description} />
            </Section>
          )}

          {(breed.origin || breed.history) && (
            <Section id="origin-title" title="Origin and history">
              {breed.origin && (
                <p className="flex items-center gap-2 font-medium text-ink">
                  <MapPin size={18} aria-hidden="true" className="text-brand-600" />
                  {breed.origin}
                </p>
              )}
              {breed.history && <Paragraphs text={breed.history} />}
            </Section>
          )}

          <Section id="physical-title" title="Physical characteristics">
            <p>{physicalSummary}</p>
            {showPhysical && (
              <dl className="grid gap-4 sm:grid-cols-2">
                {breed.coat_type && (
                  <div className="rounded-2xl bg-cream p-4">
                    <dt className="text-xs uppercase tracking-wide text-muted">
                      Coat type
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {toLabel(breed.coat_type)}
                    </dd>
                  </div>
                )}
                {breed.shedding_level && (
                  <div className="rounded-2xl bg-cream p-4">
                    <dt className="text-xs uppercase tracking-wide text-muted">
                      Shedding
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {toLabel(breed.shedding_level)}
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </Section>

          {temperament.length > 0 && (
            <Section id="temperament-title" title="Temperament and personality">
              <p>
                {breed.name} is typically described as{" "}
                {temperament.slice(0, -1).join(", ")}
                {temperament.length > 1 ? " and " : ""}
                {temperament[temperament.length - 1]}.
              </p>
            </Section>
          )}

          {breed.exercise_requirements && (
            <Section id="exercise-title" title="Exercise requirements">
              <p className="flex gap-3">
                <Dumbbell
                  size={20}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-brand-600"
                />
                <span>{breed.exercise_requirements}</span>
              </p>
            </Section>
          )}

          {showFit && (
            <Section id="fit-title" title="Family and home life">
              {breed.family_friendliness && (
                <FitRow
                  icon={Users}
                  title="Families and children"
                  text={familyText[breed.family_friendliness]}
                />
              )}
              {breed.apartment_suitability && (
                <FitRow
                  icon={Building2}
                  title="Apartment living"
                  text={apartmentText[breed.apartment_suitability]}
                />
              )}
            </Section>
          )}

          {breed.health_info && (
            <Section id="health-title" title="Common health considerations">
              <p className="flex gap-3">
                <HeartPulse
                  size={20}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-brand-600"
                />
                <span>{breed.health_info}</span>
              </p>
              <p className="text-sm text-muted">
                This is general information, not veterinary advice. Speak with a
                vet, and with a reputable rescue or breeder, about the health of
                an individual animal.
              </p>
            </Section>
          )}

          <BreedFaq faqs={breed.faqs} breedName={breed.name} />
        </div>

        {activeMeters.length > 0 && (
          <aside className="order-first lg:order-last">
            <section
              aria-labelledby="glance-title"
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 lg:sticky lg:top-24"
            >
              <h2 id="glance-title" className="font-display text-xl font-semibold">
                Care at a glance
              </h2>
              <ul className="mt-5 space-y-5">
                {activeMeters.map((meter) => (
                  <LevelMeter
                    key={meter.key}
                    icon={meter.icon}
                    label={meter.label}
                    value={breed[meter.key]}
                  />
                ))}
              </ul>
            </section>
          </aside>
        )}
      </Container>

      {/* Related breeds */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="pt-16">
          <Container>
            <SectionHeading
              titleId="related-title"
              eyebrow="You might also like"
              title={`Related ${typeWord} breeds`}
              href={listPath}
              linkLabel={`View all ${typeWord}s`}
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <BreedCard key={item.id} breed={item} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}