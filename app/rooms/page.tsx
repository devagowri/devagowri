import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingPrompt from "@/components/BookingPrompt";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { roomPhotos, rooms } from "@/constants/rooms";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Rooms in Varkala for Couples and Families",
  description:
    "Queen, king and family rooms at Devagowri Ocean View, a homestay with a pool in Manthara, Varkala. See photos and ask the host about dates and prices.",
  path: "/rooms",
});

export default function RoomsPage() {
  return (
    <>
      <PageIntro title="Rooms at our Varkala homestay">
        Three kinds of room for couples, friends and small families, all sharing the pool and garden. Tell us your dates and who is
        coming, and the host will suggest the right one and share the price.
      </PageIntro>
      <div className="wrap">
        {rooms.map((room) => (
          <article key={room.slug} id={room.slug} className="grid items-center gap-6 border-t border-line py-10 md:grid-cols-[7fr_5fr] md:gap-16 md:py-14">
            <div className="photo h-[clamp(280px,44vw,540px)]">
              <Image
                src={room.image}
                alt={room.alt}
                width={room.width}
                height={room.height}
                sizes="(max-width: 768px) 100vw, 58vw"
                priority={room === rooms[0]}
              />
            </div>
            <div>
              <h2>{room.name}</h2>
              <p className="mt-4 text-lg text-soft">{room.description}</p>
              <p className="mt-4 font-semibold">
                {room.bed}, up to {room.guests} guests
              </p>
              <Link href={`/booking?room=${room.slug}`} className="button mt-8">
                Ask about {room.name}
              </Link>
            </div>
          </article>
        ))}
      </div>
      <section className="band border-t border-line">
        <div className="wrap">
          <h2>More from inside the rooms</h2>
          <p className="mt-4 max-w-[60ch] text-soft">Every room is a little different, so ask which ones are free for your dates.</p>
          <div className="wall mt-10">
            {roomPhotos.map((photo) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="mb-3 break-inside-avoid md:mb-4"
              />
            ))}
          </div>
        </div>
      </section>
      <BookingPrompt />
      <JsonLd data={breadcrumbSchema("Rooms", "/rooms")} />
    </>
  );
}
