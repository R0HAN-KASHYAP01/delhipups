import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import ServiceCard from "../services/ServiceCard";
import ServiceWhatsAppButton from "../services/ServiceWhatsAppButton";
import { services } from "../../lib/services";

export default function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="py-16">
      <Container>
        <SectionHeading
          titleId="services-title"
          eyebrow="Our pet services"
          title="Training, boarding and walking for your pet"
          description="Need a hand with your dog or cat? Message us on WhatsApp and we will help."
          href="/services"
          linkLabel="View all services"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06} className="h-full">
              <ServiceCard service={service} showPoints={false} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <ServiceWhatsAppButton label="Chat with us on WhatsApp" size="lg" />
        </div>
      </Container>
    </section>
  );
}