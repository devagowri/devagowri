import { ArrowUpRight, MapPin, Phone } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-16 sm:py-20">
      <div className="mx-auto mb-7 flex max-w-7xl flex-col gap-5 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-16"><div><span className="text-xs font-semibold tracking-[0.16em] text-primary">COME FIND US</span><h2 className="mt-3 font-serif text-4xl tracking-[-0.04em] sm:text-5xl">Meet us in <em className="font-normal text-[#a98558]">Varkala.</em></h2></div><div className="flex items-start gap-3 text-sm leading-6 text-text-secondary"><MapPin size={18} className="mt-1 text-primary" /><span>Manthara, Varkala, Edava,<br />Keralam 695311</span></div></div>
      <div className="relative h-[300px] overflow-hidden bg-secondary sm:h-[390px]"><iframe title="Map of Manthara, Varkala, Edava, Keralam 695311" src="https://www.google.com/maps?q=Manthara%2C+Varkala%2C+Edava%2C+Kerala+695311&z=14&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" /><a href="https://www.google.com/maps/search/?api=1&query=Manthara%2C+Varkala%2C+Edava%2C+Kerala+695311" target="_blank" rel="noreferrer" className="absolute right-4 top-4 inline-flex items-center gap-2 bg-background px-4 py-3 text-xs shadow-md">Open this address in Maps <MapPin size={14} /></a></div>
      <a href="tel:+919495860071" className="mx-auto flex max-w-7xl flex-col gap-2 border-b border-border px-5 py-5 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16"><span className="inline-flex items-center gap-2"><Phone size={17} className="text-primary" /> Prefer to speak with us?</span><span className="inline-flex items-center gap-2 font-medium text-foreground">94958 60071 <ArrowUpRight size={15} className="text-primary" /></span></a>
    </section>
  );
}
