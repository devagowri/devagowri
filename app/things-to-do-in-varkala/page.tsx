import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingPrompt from "@/components/BookingPrompt";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { places } from "@/constants/places";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Things to Do in Varkala, from Cliff to Kappil",
  description:
    "A short local guide to Varkala Cliff, Papanasam Beach, Kappil lake, Janardanaswamy Temple, Sivagiri Mutt and Anjengo Fort, with tips from a homestay in Manthara.",
  path: "/things-to-do-in-varkala",
});

export default function ThingsToDoPage() {
  return (
    <>
      <PageIntro title="Things to do in Varkala">
        We are in Manthara, on the coast between Varkala Cliff and Kappil, so the busy side and the quiet side of Varkala are both easy
        to reach. These are the places we would start with.
      </PageIntro>
      <div className="wrap">
        {places.map((place) => (
          <article key={place.id} id={place.id} className="grid gap-4 border-t border-line py-10 md:grid-cols-[5fr_7fr] md:gap-16 md:py-14">
            <h2 className="!text-[clamp(1.5rem,1.3rem+0.9vw,2rem)]">{place.name}</h2>
            <div className="max-w-[62ch]">
              <p className="text-lg leading-8">{place.text}</p>
              <p className="mt-4 text-soft">{place.tip}</p>
            </div>
          </article>
        ))}
      </div>
      <section className="border-t border-line">
        <div className="wrap grid items-center gap-8 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2>When to come</h2>
            <p className="mt-5 text-soft">
              December to February is the driest and most popular time, so ask early for weekends and holidays. From June to September the
              monsoon turns everything green and the sea gets rough, which suits slow days at the house more than swimming at the beach.
            </p>
            <p className="mt-4 text-soft">
              In any season, follow the lifeguards&apos; flags on the beach. Currents along this coast can be strong.
            </p>
            <Link href="/how-to-reach" className="link mt-6 inline-block">
              How to reach us
            </Link>
          </div>
          <div className="photo aspect-[4/3]">
            <Image
              src="/pool-palm-view.jpeg"
              alt="Swimming pool and coconut palms at the homestay"
              width={1600}
              height={1200}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
      <BookingPrompt />
      <JsonLd data={breadcrumbSchema("Things to do in Varkala", "/things-to-do-in-varkala")} />
    </>
  );
}
