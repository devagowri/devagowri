import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[570px] items-center overflow-hidden text-white sm:min-h-[640px] lg:min-h-[700px]">
      <Image src="/hero.jpg" alt="A peaceful view at Devagowri Ocean View Service Villa" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#17251d]/75 via-[#17251d]/35 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <p className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-white/85"><Sparkles size={14} aria-hidden="true" /> YOUR PRIVATE ESCAPE IN VARKALA</p>
        <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.02] tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">Come for the coast.<br /><em className="font-normal text-[#e1cda9]">Stay for the feeling.</em></h1>
        <p className="mt-6 max-w-md text-base leading-7 text-white/85">A thoughtful little service villa for slower mornings, salty air and time well spent.</p>
        <Link href="#about" className="mt-9 inline-flex items-center gap-7 border-b border-white/60 pb-3 text-sm">Discover Devagowri Ocean View <ArrowDown size={15} /></Link>
      </div>
      <div className="absolute bottom-0 left-[5%] hidden w-40 bg-background px-5 py-5 text-foreground sm:block"><span className="text-[10px] tracking-[0.15em] text-text-secondary">YOUR HOME</span><p className="my-2 font-serif text-2xl leading-tight">by the<br />Arabian Sea</p><span className="text-[9px] tracking-[0.15em] text-text-secondary">VARKALA · KERALA</span></div>
    </section>
  );
}
