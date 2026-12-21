// Your WhatsApp number: country code + number, digits only (no + or spaces)
export const WHATSAPP_NUMBER = "919810005622";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

// Builds a wa.me link with a ready-typed message about this breed
export function getWhatsAppLink(breed) {
  const type = breed.animal_type === "cat" ? "cat" : "dog";
  const pageUrl = `${SITE_URL}/${type}s/${breed.slug}`;
  const text = `Hi, I saw the ${breed.name} (${type}) on DelhiPups and I would like to know more.\n${pageUrl}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}