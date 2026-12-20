import { BookOpen, SlidersHorizontal, ShieldCheck, HeartHandshake } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const reasons = [
  {
    icon: BookOpen,
    title: "Detailed breed profiles",
    text: "Temperament, history, care needs, health considerations and FAQs, all in one clear page.",
  },
  {
    icon: SlidersHorizontal,
    title: "Filters that fit real life",
    text: "Narrow breeds by size, energy, coat, grooming and personality to match your lifestyle.",
  },
  {
    icon: ShieldCheck,
    title: "Information, never sales",
    text: "We don't list, sell or broker animals. Our only goal is to help you make informed choices.",
  },
  {
    icon: HeartHandshake,
    title: "Responsible ownership",
    text: "We champion animal welfare and encourage adoption and long-term commitment.",
  },
];

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="bg-white py-16">
      <Container>
        <SectionHeading
          titleId="why-title"
          eyebrow="Why Breedwise"
          title="Built to help you choose with confidence"
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={index * 0.06} className="h-full">
                <div className="h-full rounded-3xl bg-cream p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {reason.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}