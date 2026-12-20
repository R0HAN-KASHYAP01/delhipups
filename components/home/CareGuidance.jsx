import Link from "next/link";
import { Activity, Scissors, Building2, Heart, ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const tips = [
  {
    icon: Activity,
    title: "Match energy to your lifestyle",
    text: "A high-energy breed in a quiet routine leads to boredom and stress. Be honest about your daily activity.",
    href: "/dogs?energy=low",
    cta: "See calmer breeds",
  },
  {
    icon: Scissors,
    title: "Know the grooming commitment",
    text: "Coat type decides how much brushing, shedding and professional grooming to expect.",
    href: "/dogs?grooming=low",
    cta: "See low-grooming breeds",
  },
  {
    icon: Building2,
    title: "Think about your space",
    text: "Size and activity level matter in apartments. Compact, calmer breeds often adapt best.",
    href: "/dogs?size=small",
    cta: "See small breeds",
  },
  {
    icon: Heart,
    title: "Adopt responsibly",
    text: "Consider shelters and rescues, and plan for the full lifespan, including vet care and time.",
    href: "/about",
    cta: "Our commitment",
  },
];

export default function CareGuidance() {
  return (
    <section aria-labelledby="care-title" className="py-16">
      <Container>
        <SectionHeading
          titleId="care-title"
          eyebrow="Pet care and guidance"
          title="Choosing well starts with asking the right questions"
          description="A few simple principles help you find a breed you can happily care for, for life."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {tips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <Reveal key={tip.title} delay={index * 0.06} className="h-full">
                <article className="flex h-full gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {tip.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {tip.text}
                    </p>
                    <Link
                      href={tip.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
                    >
                      {tip.cta}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}