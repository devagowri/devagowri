import Image from "next/image";
import { rooms } from "@/constants/rooms";

const facts = [
  ["Swimming pool", "In the garden, under the palms"],
  ["Garden seating", "Sofas and a parasol beside the pool"],
  [`${rooms.length} kinds of room`, "For couples, friends and small families"],
  ["Direct with the host", "No booking fees when you ask us yourself"],
];

export default function About() {
  return (
    <section id="about" className="band">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="photo aspect-[4/3]">
          <Image
            src="/interior-passage.jpeg"
            alt="The pool seen from above through banana leaves, next to the tiled roofs of the homestay"
            width={1024}
            height={768}
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>
        <div>
          <h2>Palm shade, a pool and the coast close by</h2>
          <p className="mt-5 text-soft">
            Devagowri Ocean View is a private homestay and service villa in Manthara, Varkala, close to the beaches, cafés and
            landmarks of Kerala&apos;s coast. It suits quiet mornings, relaxed family stays and easy trips around Varkala.
          </p>
          <dl className="mt-8 border-t border-line">
            {facts.map(([term, detail]) => (
              <div key={term} className="border-b border-line py-4">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-soft">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
