import Link from "next/link";
import { Cat, Dog, ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const categories = [
  {
    key: "dog",
    href: "/dogs",
    title: "Dog Breeds",
    text: "From pocket-sized companions to gentle giants.",
    icon: Dog,
    tone: "bg-brand-100 text-brand-700",
  },
  {
    key: "cat",
    href: "/cats",
    title: "Cat Breeds",
    text: "Playful, calm, chatty or independent. Find your match.",
    icon: Cat,
    tone: "bg-sage-100 text-sage-700",
  },
];

// These links use the filter names we will build on the Dogs/Cats pages in Part 3C
const quickLinks = [
  { label: "Small dogs", href: "/dogs?size=small" },
  { label: "Large dogs", href: "/dogs?size=large" },
  { label: "Low-energy dogs", href: "/dogs?energy=low" },
  { label: "Low-grooming dogs", href: "/dogs?grooming=low" },
  { label: "Calm cats", href: "/cats?energy=low" },
  { label: "Long-haired cats", href: "/cats?coat=long" },
  { label: "Low-grooming cats", href: "/cats?grooming=low" },
  { label: "Playful cats", href: "/cats?temperament=playful" },
];

export default function CategorySection({ counts }) {
  return (
    <section aria-labelledby="categories-title" className="py-16">
      <Container>
        <SectionHeading
          titleId="categories-title"
          eyebrow="Browse by pet category"
          title="Start with the companion you love"
          description="Choose a category, or jump straight to a popular way of browsing."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const total = counts[category.key];

            return (
              <Reveal key={category.key} delay={index * 0.08}>
                <Link
                  href={category.href}
                  className={`group flex items-center gap-6 rounded-3xl p-8 transition hover:-translate-y-1 hover:shadow-lg ${category.tone}`}
                >
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/70">
                    <Icon size={40} aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-2xl font-semibold text-ink">
                      {category.title}
                    </span>
                    <span className="mt-1 block text-sm text-ink/70">
                      {category.text}
                    </span>
                    <span className="mt-3 block text-sm font-semibold">
                      {total} {total === 1 ? "breed" : "breeds"}
                    </span>
                  </span>
                  <ArrowRight
                    size={22}
                    aria-hidden="true"
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            );
          })}
        </div>

        <ul className="mt-8 flex flex-wrap gap-3" aria-label="Quick browse links">
          {quickLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-ink/10 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}