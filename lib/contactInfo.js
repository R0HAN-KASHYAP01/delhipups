// Your WhatsApp number: country code + number, digits only (no + or spaces)
export const WHATSAPP_NUMBER = "919810005622";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

function buildLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Link for the button on each breed page
export function getWhatsAppLink(breed) {
  const type = breed.animal_type === "cat" ? "cat" : "dog";
  const pageUrl = `${SITE_URL}/${type}s/${breed.slug}`;
  return buildLink(
    `Hi, I saw the ${breed.name} (${type}) on DelhiPups and I would like to know more.\n`
  );
}

// Link for the pet service buttons. Pass a service title like "Pet Training",
// or nothing for a general enquiry.
export function getServiceWhatsAppLink(service) {
  const about = service
    ? `your ${service.toLowerCase()} service`
    : "your pet services (training, boarding and walking)";

  return buildLink(
    `Hi DelhiPups, I would like to know more about ${about}.\n\nMy pet: (dog or cat, breed, age)\nWhat I need: `
  );
}