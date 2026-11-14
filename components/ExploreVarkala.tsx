import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ExploreVarkala() {
  return (
    <section id="experiences" className="grid bg-foreground text-white md:grid-cols-2">
      <div className="relative min-h-[340px] md:min-h-[560px]"><Image src="/entrance.jpg" alt="The entrance to Devagowri Ocean View Service Villa" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /><span className="absolute bottom-5 left-6 text-[10px] tracking-[0.16em]">A WARM WELCOME, ALWAYS</span></div>
      <div className="flex flex-col items-start px-7 py-14 sm:px-12 sm:py-20 lg:px-[13%]"><span className="text-xs tracking-[0.17em] text-background/75">OUTSIDE YOUR DOOR</span><h2 className="mt-6 font-serif text-5xl leading-[1.03] tracking-[-0.04em] sm:text-6xl">A little sea.<br /><em className="font-normal text-[#d6c39d]">A lot of soul.</em></h2><p className="mt-5 max-w-md text-sm leading-7 text-background/75">From the red cliffs and beach cafés to quiet stretches of sand, Varkala is best discovered at your own pace. We&apos;re here to point you toward the places you&apos;ll love.</p><Link className="mt-7 inline-flex items-center gap-4 border-b border-background/50 pb-2 text-sm" href="/#location">Find us in Varkala <ArrowUpRight size={15} /></Link><div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-12 text-[10px] tracking-[0.13em] text-background/70"><span>BEACH DAYS</span><span>LOCAL FAVOURITES</span><span>SLOW EVENINGS</span></div></div>
    </section>
  );
}
