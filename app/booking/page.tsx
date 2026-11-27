import BookingPageContent from "@/components/BookingPageContent";

export const metadata = {
  title: "Check Room Availability",
  alternates: {
    canonical: "/booking",
  },
  description:
    "Check room availability and enquire directly for a personal stay at Devagowri Ocean View Service Villa in Varkala.",
  openGraph: {
    title: "Check Availability | Devagowri Ocean View",
    description:
      "Enquire about dates, room options and prices for your Varkala stay.",
    images: [{ url: "/bedroom1.jpg", alt: "A room at Devagowri Ocean View" }],
  },
};

export default function BookingPage() {
  return <BookingPageContent />;
}
