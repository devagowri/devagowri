import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Gallery from "@/components/Gallery";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Photos & Gallery",
  alternates: {
    canonical: "/gallery",
  },
  description:
    "View photos of the rooms, swimming pool, garden and welcoming spaces at Devagowri Ocean View Service Villa in Varkala.",
  openGraph: {
    title: "Photos & Gallery | Devagowri Ocean View",
    description:
      "Explore the rooms, pool, garden and welcoming spaces at Devagowri Ocean View in Varkala.",
    images: [{ url: "/tropical-pool.jpeg", alt: "Pool and garden at Devagowri Ocean View" }],
  },
};

export default function GalleryPage() {
  return <><Navbar /><main className="pt-8"><Gallery full /></main><SiteFooter /></>;
}
