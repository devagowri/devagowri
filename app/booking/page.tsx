import type { Metadata } from "next";
import { Suspense } from "react";
import BookingPageContent, { BookingFields } from "@/components/BookingPageContent";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Check Dates and Ask for a Price",
  description:
    "Send your dates to the host of Devagowri Ocean View in Varkala on WhatsApp and get the room options and price directly, with no booking fees.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <PageIntro title="Check dates for your Varkala stay">
        Choose your dates and we&apos;ll open WhatsApp with your request ready to send. The host replies with the rooms that are free and
        the total price.
      </PageIntro>
      <BookingPageContent
        fields={
          <Suspense fallback={<BookingFields />}>
            <BookingFields fromUrl />
          </Suspense>
        }
      />
      <JsonLd data={breadcrumbSchema("Check dates", "/booking")} />
    </>
  );
}
