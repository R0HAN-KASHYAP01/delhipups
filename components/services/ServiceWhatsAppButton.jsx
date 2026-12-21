import { WhatsAppIcon } from "../ui/SocialIcons";
import { getServiceWhatsAppLink } from "../../lib/contactInfo";

// service: the service title (e.g. "Pet Training"), or leave empty for a general enquiry
// tone="green" on light backgrounds, tone="white" on the orange banner
export default function ServiceWhatsAppButton({
  service,
  label = "Enquire on WhatsApp",
  tone = "green",
  size = "md",
  className = "",
}) {
  const tones = {
    green: "bg-[#25D366] text-[#0b3d1e] hover:bg-[#1ebe5b]",
    white: "bg-white text-brand-700 hover:bg-brand-50",
  };
  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <a
      href={getServiceWhatsAppLink(service)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold shadow-sm transition ${tones[tone]} ${sizes[size]} ${className}`}
    >
      <WhatsAppIcon size={size === "lg" ? 22 : 20} />
      {label}
      <span className="sr-only">
        {service ? ` about ${service}` : ""} (opens in a new tab)
      </span>
    </a>
  );
}