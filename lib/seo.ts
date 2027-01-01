import type { Metadata } from "next";
import { rooms } from "@/constants/rooms";
import { MAP_LINK, SITE } from "@/constants/site";

type PageInput = { title: string; description: string; path: string; absoluteTitle?: boolean };

export function pageMetadata({ title, description, path, absoluteTitle }: PageInput): Metadata {
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: `The pool and palms at ${SITE.name}` };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE.name,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function lodgingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${SITE.url}/#lodging`,
    url: SITE.url,
    name: SITE.name,
    alternateName: SITE.otherNames,
    description: SITE.description,
    logo: `${SITE.url}/logo.jpeg`,
    image: ["/pool-palm-view.jpeg", "/interior-passage.jpeg", "/hero.jpg", "/bedroom1.jpg"].map((path) => SITE.url + path),
    telephone: SITE.phones[0].schema,
    email: SITE.email,
    hasMap: MAP_LINK,
    contactPoint: SITE.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.schema,
      contactType: "reservations",
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    amenityFeature: ["Swimming pool", "Garden"].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    containsPlace: rooms.map((room) => ({
      "@type": "HotelRoom",
      name: room.name,
      description: room.description,
      url: `${SITE.url}/rooms#${room.slug}`,
      image: SITE.url + room.image,
      occupancy: { "@type": "QuantitativeValue", maxValue: room.guests },
    })),
  };
}

export function breadcrumbSchema(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name, item: SITE.url + path },
    ],
  };
}
