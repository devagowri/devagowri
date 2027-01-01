import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/constants/rooms";

export default function Rooms() {
  return (
    <section id="rooms" className="bg-mist">
      <div className="eave" aria-hidden="true" />
      <div className="wrap pb-[72px] pt-14 md:pb-28 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2>Rooms at the homestay</h2>
          <Link href="/rooms" className="link">
            See all room photos
          </Link>
        </div>
        <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-[16fr_9fr_9fr]">
          {rooms.map((room) => (
            <article key={room.slug}>
              <Link href={`/rooms#${room.slug}`} className="photo aspect-[4/3] md:aspect-auto md:h-[clamp(300px,36vw,460px)]">
                <Image
                  src={room.image}
                  alt={room.alt}
                  width={room.width}
                  height={room.height}
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </Link>
              <h3 className="mt-4">{room.name}</h3>
              <p className="text-soft">
                {room.bed}, up to {room.guests} guests
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
