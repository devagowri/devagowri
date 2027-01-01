import type { MetadataRoute } from "next";
import { galleryGroups } from "@/constants/gallery";
import { rooms } from "@/constants/rooms";
import { SITE } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const galleryImages = galleryGroups.flatMap((group) => group.photos.map((photo) => SITE.url + photo.src));

  return [
    { url: SITE.url, images: [`${SITE.url}/pool-palm-view.jpeg`] },
    { url: `${SITE.url}/rooms`, images: rooms.map((room) => SITE.url + room.image) },
    { url: `${SITE.url}/gallery`, images: galleryImages },
    { url: `${SITE.url}/things-to-do-in-varkala` },
    { url: `${SITE.url}/how-to-reach` },
    { url: `${SITE.url}/booking` },
  ];
}
