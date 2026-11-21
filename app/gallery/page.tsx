import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Gallery from "@/components/Gallery";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Gallery | Devagowri Ocean View, Varkala",
  description: "Explore the rooms, pool, garden and welcoming spaces at Devagowri Ocean View Service Villa in Varkala.",
};

export default function GalleryPage() {
  return <><Navbar /><main className="pt-8"><Gallery full /></main><SiteFooter /></>;
}
