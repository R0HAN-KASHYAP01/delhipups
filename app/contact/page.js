import { Lightbulb, Pencil, Mail, Handshake } from "lucide-react";
import Container from "../../components/ui/Container";
import ContactForm from "../../components/contact/ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Suggest a breed, report a correction, or ask us a question. We'd love to hear from you.",
  alternates: { canonical: "/contact" },
};

const reasons = [
  {
    icon: Lightbulb,
    title: "Suggest a breed",
    text: "Can’t find a breed you’re curious about? Let us know.",
  },
  {
    icon: Pencil,
    title: "Report a correction",
    text: "Spotted something inaccurate or out of date? Help us fix it.",
  },
  {
    icon: Mail,
    title: "Ask a question",
    text: "Unsure how something works on Breedwise? Just ask.",
  },
  {
    icon: Handshake,
    title: "Work with us",
    text: "Rescues, shelters and pet-welfare groups are especially welcome.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-ink/5 bg-white py-12">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Contact us
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            We’d love to hear from you
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Send us a message and we’ll get back to you as soon as we can.
          </p>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="font-display text-2xl font-semibold">
            What can we help with?
          </h2>
          <ul className="mt-6 space-y-6">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <li key={reason.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{reason.title}</h3>
                    <p className="mt-1 text-sm text-muted">{reason.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </Container>
    </>
  );
}