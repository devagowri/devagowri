export const SITE = {
  name: "Devagowri Ocean View",
  otherNames: ["Devagowri's Oceanview", "Devagowri Ocean View Service Villa"],
  url: "https://www.devagowri.com",
  description:
    "Devagowri Ocean View is a homestay with a swimming pool and garden in Manthara, close to the beaches of Varkala, Kerala. Ask the host directly about dates and prices.",
  email: "rajimanthra1975@gmail.com",
  whatsapp: "919495860071",
  phones: [
    { label: "94958 60071", href: "tel:+919495860071", schema: "+91 94958 60071" },
    { label: "97447 51388", href: "tel:+919744751388", schema: "+91 97447 51388" },
  ],
  address: {
    street: "Manthara",
    locality: "Varkala",
    region: "Kerala",
    postalCode: "695311",
    country: "IN",
    full: "Manthara, Varkala, Edava, Kerala 695311",
  },
  tagManagerId: "GTM-MKPHZKDJ",
} as const;

export const MAP_QUERY = encodeURIComponent(SITE.address.full);

export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
