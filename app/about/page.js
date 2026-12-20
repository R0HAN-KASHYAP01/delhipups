import { BookOpen, Check, Heart, HeartHandshake, ShieldCheck } from "lucide-react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Button from "../../components/ui/Button";
import Reveal from "../../components/ui/Reveal";

export const metadata = {
  title: "About Us",
  description:
    "Breedwise is a dog and cat breed information platform committed to informed choices, animal welfare and responsible pet ownership.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: BookOpen,
    title: "Informed choices",
    text: "Good decisions start with honest, clear information about temperament, care needs and everyday life with a breed.",
  },
  {
    icon: Heart,
    title: "Welfare comes first",
    text: "A breed is only a good match if the animal’s needs for exercise, company, health care and attention can truly be met.",
  },
  {
    icon: HeartHandshake,
    title: "Adoption is encouraged",
    text: "Shelters and rescues are full of wonderful animals, many of them purebred. We encourage people to consider adopting.",
  },
  {
    icon: ShieldCheck,
    title: "Honest information",
    text: "We describe the challenges of each breed as clearly as the joys, because that’s what helps people and animals thrive.",
  },
];

const ownership = [
  "Plan for the whole lifespan, which can be 10 to 15 years or more.",
  "Budget for food, routine and emergency vet care, grooming and supplies.",
  "Be honest about your time, energy, space and daily routine.",
  "Consider adopting from a shelter or rescue before anything else.",
  "If you choose a breeder, pick one who health-tests and welcomes questions.",
  "Commit to training, socialization, identification and regular check-ups.",
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink/5 bg-white py-12 sm:py-16">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            About Breedwise
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Helping people understand the animals they love
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Breedwise is a place to explore dog and cat breeds in depth, so that
            every home can find a companion it is truly ready for.
          </p>
        </Container>
      </section>

      <section aria-labelledby="mission-title" className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 id="mission-title" className="font-display text-3xl font-semibold sm:text-4xl">
              Our mission
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-ink/80">
              <p>
                Every year, many animals lose their homes because the match
                between person and pet was never quite right. A high-energy dog
                in a quiet flat, or a long-haired cat for someone with no time
                to groom, can lead to stress for everyone involved.
              </p>
              <p>
                Our mission is to make breed information clear, honest and easy
                to explore, so people understand what life with a breed really
                looks like before they make a lifelong commitment.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-brand-50 p-8">
              <h3 className="font-display text-xl font-semibold">
                What you’ll find here
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-600" />
                  Detailed profiles covering temperament, history, health and care.
                </li>
                <li className="flex gap-3">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-600" />
                  Filters for size, energy, coat, grooming and personality.
                </li>
                <li className="flex gap-3">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-600" />
                  Guidance that puts the animal’s wellbeing first.
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="bg-white py-16">
        <Container>
          <SectionHeading
            titleId="values-title"
            eyebrow="What we believe"
            title="Principles behind everything we publish"
            align="center"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.06} className="h-full">
                  <div className="h-full rounded-3xl bg-cream p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {value.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="not-marketplace-title" className="py-16">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 rounded-[2rem] bg-sage-100 p-8 sm:flex-row sm:items-center sm:p-12">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-sage-700">
                <ShieldCheck size={32} aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="not-marketplace-title"
                  className="font-display text-2xl font-semibold"
                >
                  An information platform, never a marketplace
                </h2>
                <p className="mt-2 max-w-3xl leading-relaxed text-ink/80">
                  Breedwise does not list, sell, price or broker animals, and we
                  never will. Our content is general information to help you
                  learn. It is not veterinary advice, so please speak with a
                  qualified vet about any individual animal.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="ownership-title" className="pb-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Responsible pet ownership
            </p>
            <h2 id="ownership-title" className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              A pet is a promise
            </h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              Bringing an animal home is a commitment of time, money and care
              that lasts for years. These principles guide how we think about
              ownership.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {ownership.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-ink/5"
                >
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-sage-700" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="about-cta-title" className="pb-4">
        <Container>
          <Reveal>
            <div className="rounded-[2rem] bg-brand-600 px-6 py-14 text-center text-white sm:px-12">
              <h2
                id="about-cta-title"
                className="mx-auto max-w-2xl font-display text-3xl font-semibold sm:text-4xl"
              >
                Ready to explore?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/85">
                Browse our breed profiles, or get in touch if you have a
                question or suggestion.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/dogs" variant="secondary" size="lg">
                  Explore dogs
                </Button>
                <Button href="/cats" variant="secondary" size="lg">
                  Explore cats
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}