import Image from "next/image";
import Link from "next/link";
import { places } from "@/constants/places";

export default function ExploreVarkala() {
  return (
    <section id="experiences" className="bg-sea-deep text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-[640px]">
          <Image
            src="/hero.jpg"
            alt="The villa lit up in the evening behind the garden"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="px-5 py-16 md:px-10 lg:px-16 lg:py-24">
          <h2>Out for the cliffs, back for the evening</h2>
          <ul className="mt-8 border-t border-white/20">
            {places.slice(0, 4).map((place) => (
              <li key={place.id} className="border-b border-white/20">
                <Link href={`/things-to-do-in-varkala#${place.id}`} className="block py-4 transition-colors hover:bg-white/5">
                  <span className="text-lg font-semibold">{place.name}</span>
                  <span className="block text-white/80">{place.short}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/things-to-do-in-varkala" className="link !text-white">
              Things to do in Varkala
            </Link>
            <Link href="/how-to-reach" className="link !text-white">
              How to reach us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
