import { ClipboardList, MessageCircle, PawPrint } from "lucide-react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Reveal from "../../components/ui/Reveal";
import ServiceCard from "../../components/services/ServiceCard";
import ServiceWhatsAppButton from "../../components/services/ServiceWhatsAppButton";
import { services } from "../../lib/services";

export const metadata = {
  title: "Pet Services",
  description:
    "Pet training, boarding and dog walking. Message DelhiPups on WhatsApp to ask about our services.",
  alternates: { canonical: "/services" },
};

const steps = [
  {
    icon: MessageCircle,
    title: "Message us on WhatsApp",
    text: "Tap any button on this page. A message is already typed for you, so you only need to press send.",
  },
  {
    icon: ClipboardList,
    title: "Tell us about your pet",
    text: "Share your pet's breed, age, temperament and what you need, such as dates for boarding or the walking schedule.",
  },
  {
    icon: PawPrint,
    title: "We plan it with you",
    text: "We reply with how we can help, the details and the cost, so you know what to expect before you decide.",
  },
];

const faqs = [
  {
    question: "How do I book a service?",
    answer:
      "Send us a message on WhatsApp using any button on this page. Tell us which service you need and a little about your pet, and we will reply with the next steps.",
  },
  {
    question: "What should I tell you about my pet?",
    answer:
      "Their breed, age, size, energy level, any health conditions or medicines, and anything that makes them nervous or excited. The more we know, the better we can care for them.",
  },
  {
    question: "How much do the services cost?",
    answer:
      "Cost depends on the service, how often you need it and your pet's needs. Message us and we will give you a clear price before anything starts.",
  },
  {
    question: "Do you look after both dogs and cats?",
    answer:
      "Ask us on WhatsApp about the service you need for your pet, and we will tell you what we can do.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Intro */}
      <section className="border-b border-ink/5 bg-white py-12 sm:py-16">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Pet services
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Training, boarding and walking, with care your pet will love
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Whether your pet needs good manners, a safe place to stay or a daily
            walk, we are here to help. Message us on WhatsApp to get started.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ServiceWhatsAppButton label="Chat on WhatsApp" size="lg" />
            <a
              href="#training"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-medium ring-1 ring-ink/10 transition hover:bg-brand-50"
            >
              See what we offer
            </a>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="offer-title" className="py-16">
        <Container>
          <SectionHeading
            titleId="offer-title"
            eyebrow="What we offer"
            title="Choose the care your pet needs"
            align="center"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.06} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="bg-white py-16">
        <Container>
          <SectionHeading
            titleId="how-title"
            eyebrow="How it works"
            title="Getting started takes three simple steps"
            align="center"
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.06} className="h-full">
                  <li className="relative h-full rounded-3xl bg-cream p-6">
                    <span className="absolute right-5 top-4 font-display text-5xl font-semibold text-brand-600/15">
                      {index + 1}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="py-16">
        <Container className="max-w-3xl">
          <SectionHeading
            titleId="faq-title"
            eyebrow="Questions"
            title="Good to know"
            align="center"
          />
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5 open:ring-brand-500/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-xl text-brand-600 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="services-cta-title" className="pb-4">
        <Container>
          <Reveal>
            <div className="rounded-[2rem] bg-brand-600 px-6 py-14 text-center text-white sm:px-12">
              <h2
                id="services-cta-title"
                className="mx-auto max-w-2xl font-display text-3xl font-semibold sm:text-4xl"
              >
                Ready to give your pet the best care?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/85">
                Send us a message on WhatsApp and tell us what your pet needs.
                We will take it from there.
              </p>
              <div className="mt-8">
                <ServiceWhatsAppButton
                  tone="white"
                  size="lg"
                  label="Message us on WhatsApp"
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}