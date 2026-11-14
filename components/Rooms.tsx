import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const rooms = [
  { name: "The Garden Room", type: "QUEEN ROOM", guests: "2 guests", image: "/bedroom1.jpg", description: "A quiet retreat with leafy views and a private sit-out." },
  { name: "The Coconut Suite", type: "FAMILY SUITE", guests: "3 guests", image: "/bedroom2.jpg", description: "Slow mornings, soft light and room to make yourself at home." },
  { name: "The Verandah Room", type: "KING ROOM", guests: "2 guests", image: "/bedroom3.jpg", description: "An easy, comfortable base for days spent by the sea." },
];

export default function Rooms() {
  return (
    <section id="rooms" className="bg-[#f0efe8] px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="text-xs font-semibold tracking-[0.16em] text-primary">REST EASY</span><h2 className="mt-3 font-serif text-4xl tracking-[-0.04em] sm:text-5xl">Find your <em className="font-normal text-[#a98558]">corner.</em></h2></div><Link href="/booking" className="inline-flex items-center gap-3 text-sm text-primary">Enquire about a room <ArrowUpRight size={16} /></Link></div>
        <div className="grid gap-8 md:grid-cols-3 md:gap-5">
          {rooms.map((room, index) => <article key={room.name}>
            <Link href="/booking" className="group relative block aspect-[4/3] overflow-hidden bg-secondary"><Image src={room.image} alt={room.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 bg-foreground/70 px-3 py-2 text-[10px] tracking-[0.12em] text-white">0{index + 1} / 03</span><span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center bg-background text-foreground"><ArrowUpRight size={17} /></span></Link>
            <div className="mt-4 flex justify-between text-[10px] tracking-[0.13em] text-text-secondary"><span>{room.type}</span><span>{room.guests}</span></div><h3 className="mt-2 font-serif text-2xl">{room.name}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-text-secondary">{room.description}</p>
          </article>)}
        </div>
        <div className="mt-9 flex flex-col gap-3 border-t border-[#d9dcd2] pt-5 sm:flex-row sm:items-center"><p className="flex-1 font-serif text-base italic text-text-secondary">Every stay is a little different. Tell us what you&apos;re looking for and we&apos;ll help find the right room.</p><Link className="inline-flex items-center gap-3 text-sm text-primary" href="/booking">Let&apos;s talk <ArrowRight size={15} /></Link></div>
      </div>
    </section>
  );
}
