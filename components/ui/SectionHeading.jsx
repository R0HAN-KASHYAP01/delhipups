import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  titleId,
  eyebrow,
  title,
  description,
  href,
  linkLabel,
  align = "left",
}) {
  const centered = align === "center";

  return (
    <div
      className={`mb-10 flex flex-col gap-4 ${
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            {eyebrow}
          </p>
        )}
        <h2 id={titleId} className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          {title}
        </h2>
        {description && <p className="mt-3 text-muted">{description}</p>}
      </div>

      {href && linkLabel && (
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
        >
          {linkLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}