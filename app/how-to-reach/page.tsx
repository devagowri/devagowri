import type { Metadata } from "next";
import BookingPrompt from "@/components/BookingPrompt";
import JsonLd from "@/components/JsonLd";
import Location from "@/components/Location";
import PageIntro from "@/components/PageIntro";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How to Reach Us in Manthara, Varkala",
  description:
    "Directions to Devagowri Ocean View in Manthara, Edava, near Varkala, by train to Varkala Sivagiri station, from Thiruvananthapuram airport or by road.",
  path: "/how-to-reach",
});

const ways = [
  {
    title: "By train",
    text: "Varkala Sivagiri (station code VAK) is the main station, on the line between Thiruvananthapuram and Kollam. Edavai station is nearer to this side of the coast, but fewer trains stop there. Autos and taxis wait outside Varkala Sivagiri.",
  },
  {
    title: "By air",
    text: "Thiruvananthapuram International Airport (TRV) is the closest. Varkala is roughly 40 to 50 km north of it, depending on the route. Traffic varies, so allow up to two hours by taxi.",
  },
  {
    title: "By road",
    text: "Head for Varkala, then follow the coast north towards Edava. Ask for Manthara. If your map takes you somewhere unexpected, call us and we will guide you in.",
  },
];

export default function HowToReachPage() {
  return (
    <>
      <PageIntro title="How to reach us near Varkala">
        Devagowri Ocean View is in Manthara, Edava, a little north of Varkala Cliff. Save our number before you travel, and look for our
        sign at the gate.
      </PageIntro>
      <div className="wrap">
        {ways.map((way) => (
          <section key={way.title} className="grid gap-4 border-t border-line py-10 md:grid-cols-[5fr_7fr] md:gap-16">
            <h2 className="!text-[clamp(1.5rem,1.3rem+0.9vw,2rem)]">{way.title}</h2>
            <p className="max-w-[62ch] text-lg leading-8">{way.text}</p>
          </section>
        ))}
      </div>
      <div className="border-t border-line">
        <Location />
      </div>
      <BookingPrompt />
      <JsonLd data={breadcrumbSchema("How to reach", "/how-to-reach")} />
    </>
  );
}
