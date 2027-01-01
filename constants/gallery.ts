import { roomPhotos } from "@/constants/rooms";

export type Photo = { src: string; width: number; height: number; alt: string };

export const galleryGroups: { title: string; photos: Photo[] }[] = [
  {
    title: "Pool and garden",
    photos: [
      { src: "/pool-palm-view.jpeg", width: 1600, height: 1200, alt: "Swimming pool reflecting tall coconut palms" },
      { src: "/interior-passage.jpeg", width: 1024, height: 768, alt: "Swimming pool seen from above through banana leaves" },
      { src: "/tropical-pool.jpeg", width: 799, height: 768, alt: "Garden sofas under a large parasol beside the tiled roof" },
      { src: "/outdoor-garden-lounge.jpeg", width: 580, height: 768, alt: "Garden seating in the shade with palms behind" },
      { src: "/pool-patio-view.jpeg", width: 1024, height: 387, alt: "Patio, parasol and swimming pool side by side" },
    ],
  },
  {
    title: "Rooms",
    photos: [
      { src: "/bedroom1.jpg", width: 1599, height: 1200, alt: "Wooden queen bed with an air conditioner and dressing table" },
      { src: "/bedroom2.jpg", width: 1200, height: 1599, alt: "Bed with blue cushions and a folded towel swan" },
      { src: "/bedroom3.jpg", width: 864, height: 1152, alt: "King bed with a mirror and dressing table" },
      ...roomPhotos,
    ],
  },
  {
    title: "The house",
    photos: [
      { src: "/hero.jpg", width: 1599, height: 1200, alt: "The two-storey villa lit up at night behind the garden" },
      { src: "/entrance.jpg", width: 1504, height: 1004, alt: "The front gate with the Devagowri's Oceanview sign" },
      { src: "/interior-lounge.jpeg", width: 1200, height: 1600, alt: "Shared space with a bookshelf and wooden floor" },
      { src: "/interior-guest-entry.jpeg", width: 1200, height: 1600, alt: "Tiled hall with an open door to the garden" },
      { src: "/stair.jpg", width: 1004, height: 1504, alt: "Staircase to the upper floor" },
    ],
  },
  {
    title: "Bathrooms",
    photos: [
      { src: "/bathroom.jpg", width: 1504, height: 1004, alt: "Bathroom with patterned tiles and a washbasin" },
      { src: "/bathroom-vanity.jpeg", width: 1200, height: 1600, alt: "Bathroom with grey tiles and a high window" },
      { src: "/bathroom-window.jpeg", width: 1200, height: 1600, alt: "Bathroom with a window above the toilet" },
    ],
  },
];
