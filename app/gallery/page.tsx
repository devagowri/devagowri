import type { Metadata } from "next";
import BookingPrompt from "@/components/BookingPrompt";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Photos of the Pool, Garden and Rooms",
  description: "See the swimming pool, garden, rooms and bathrooms at Devagowri Ocean View, a homestay in Manthara, Varkala.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageIntro title="Photos of the homestay">The pool, the garden, the rooms and the house as they are</PageIntro>
      <div className="wrap pb-20 md:pb-28">
        <Gallery />
      </div>
      <BookingPrompt />
      <JsonLd data={breadcrumbSchema("Gallery", "/gallery")} />
    </>
  );
}
