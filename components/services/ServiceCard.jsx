import { Check } from "lucide-react";
import ServiceWhatsAppButton from "./ServiceWhatsAppButton";

export default function ServiceCard({ service, showPoints = true }) {
  const Icon = service.icon;

  return (
    <article
      id={service.id}
      className="flex h-full scroll-mt-24 flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Solid orange tile with a soft outer ring */}
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-md ring-8 ring-brand-100">
        <Icon size={32} strokeWidth={1.75} aria-hidden="true" />
      </span>

      <h3 className="mt-6 font-display text-2xl font-semibold">
        {service.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-brand-600">
        {service.tagline}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {service.description}
      </p>

      {showPoints && (
        <ul className="mt-5 space-y-3 text-sm">
          {service.points.map((point) => (
            <li key={point} className="flex gap-3">
              <Check
                size={18}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-sage-700"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-7">
        <ServiceWhatsAppButton
          service={service.title}
          label={`Enquire about ${service.title.replace("Pet ", "").toLowerCase()}`}
          className="w-full"
        />
      </div>
    </article>
  );
}