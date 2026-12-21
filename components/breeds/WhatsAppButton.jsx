import { WhatsAppIcon } from "../ui/SocialIcons";
import { getWhatsAppLink } from "../../lib/contactInfo";

export default function WhatsAppButton({ breed }) {
  return (
    <a
      href={getWhatsAppLink(breed)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#0b3d1e] shadow-sm transition hover:bg-[#1ebe5b]"
    >
      <WhatsAppIcon size={20} />
      Contact on WhatsApp
      <span className="sr-only"> about {breed.name} (opens in a new tab)</span>
    </a>
  );
}