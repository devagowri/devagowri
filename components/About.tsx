import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Leaf, Sparkles } from "lucide-react";

const highlights = [
  { title: "Comfortable rooms", text: "Thoughtful spaces to slow down and rest.", icon: Heart },
  { title: "A warm welcome", text: "Personal hospitality from the moment you arrive.", icon: Sparkles },
  { title: "A calmer pace", text: "Room to reconnect with yourself and the coast.", icon: Leaf },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
      <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
        <span className="text-xs font-semibold tracking-[0.16em] text-primary">A LITTLE SPACE TO EXHALE</span>
        <span className="hidden text-[10px] tracking-[0.14em] text-text-secondary sm:block">01 — THE STAY</span>
      </div>
      <div className="grid gap-8 pb-10 md:grid-cols-[1.1fr_0.8fr] md:items-end md:gap-16">
        <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">Good things happen<br />when you <em className="font-normal text-[#a98558]">slow down.</em></h2>
        <div>
          <p className="text-sm leading-7 text-text-secondary">
            Devagowri Ocean View is a private homestay and service villa in Manthara, Varkala, close to the beaches, cafés and landmarks of Kerala&apos;s coast. Made for quiet mornings, relaxed family stays and easy trips around Varkala, it is a comfortable base for guests looking for a peaceful place near Varkala Beach.
          </p>
          <Link href="/booking#contact" className="mt-5 inline-flex items-center gap-3 border-b border-primary/40 pb-2 text-sm text-primary">A little about us <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[320px] overflow-hidden sm:min-h-[410px]">
          <Image src="/hero.jpg" alt="A quiet corner of the service villa" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white sm:bottom-8 sm:left-8"><span className="text-[10px] tracking-[0.16em]">YOUR HOME AWAY FROM HOME</span><h3 className="mt-2 font-serif text-3xl">Stay. Relax. Feel at home.</h3></div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1">
          {highlights.map(({ title, text, icon: Icon }, index) => <article key={title} className="flex min-h-28 items-center gap-4 border border-border bg-white p-5 sm:block md:flex"><div className="mb-2 grid h-10 w-10 shrink-0 place-items-center bg-secondary text-primary"><Icon size={18} strokeWidth={1.6} /></div><div><span className="text-[10px] tracking-[0.14em] text-text-secondary">0{index + 1}</span><h3 className="mt-1 text-base font-semibold text-foreground">{title}</h3><p className="mt-1 text-xs leading-5 text-text-secondary">{text}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}
