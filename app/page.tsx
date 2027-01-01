import type { Metadata } from "next";
import About from "@/components/About";
import ExploreVarkala from "@/components/ExploreVarkala";
import FrequentlyAskedQuestions from "@/components/FrequentlyAskedQuestions";
import GalleryPreview from "@/components/GalleryPreview";
import GoogleReviews from "@/components/GoogleReviews";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Rooms from "@/components/Rooms";
import { SITE } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Homestay with Pool near Varkala Beach | ${SITE.name}`,
  absoluteTitle: true,
  description: SITE.description,
  path: "/",
});

export default function LandingPage() {
  return (
    <>
      <Hero />
      <About />
      <Rooms />
      <GalleryPreview />
      <ExploreVarkala />
      <GoogleReviews />
      <FrequentlyAskedQuestions />
      <div className="border-t border-line">
        <Location />
      </div>
    </>
  );
}
