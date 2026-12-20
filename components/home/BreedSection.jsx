import { PawPrint } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import EmptyState from "../ui/EmptyState";
import Reveal from "../ui/Reveal";
import BreedCard from "../breeds/BreedCard";

export default function BreedSection({
  id,
  eyebrow,
  title,
  description,
  href,
  linkLabel,
  breeds,
  emptyTitle = "Nothing here yet",
  emptyDescription = "Check back soon. New breeds are added regularly.",
  background = "",
}) {
  return (
    <section aria-labelledby={`${id}-title`} className={`py-16 ${background}`}>
      <Container>
        <SectionHeading
          titleId={`${id}-title`}
          eyebrow={eyebrow}
          title={title}
          description={description}
          href={href}
          linkLabel={linkLabel}
        />

        {breeds.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {breeds.map((breed, index) => (
              <Reveal key={breed.id} delay={index * 0.06} className="h-full">
                <BreedCard breed={breed} />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={PawPrint}
            title={emptyTitle}
            description={emptyDescription}
          />
        )}
      </Container>
    </section>
  );
}