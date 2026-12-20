import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

export default function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="pb-4 pt-8">
      <Container>
        <Reveal>
          <div className="rounded-[2rem] bg-brand-600 px-6 py-14 text-center text-white sm:px-12">
            <h2
              id="cta-title"
              className="mx-auto max-w-2xl font-display text-3xl font-semibold sm:text-4xl"
            >
              Missing a breed, or have a question?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              We’d love to hear from you. Send us a suggestion, a correction or
              a question and we’ll get back to you.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="secondary" size="lg">
                Contact us
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}