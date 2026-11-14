import { ArrowRight, Sparkles } from "lucide-react";

export default function BookingSearch() {
  return (
    <section id="booking" className="relative z-10 mx-auto -mt-1 max-w-6xl px-5 sm:px-8">
      <form action="/booking" method="get" className="grid gap-3 bg-white p-5 shadow-[0_14px_40px_rgba(38,59,50,0.09)] sm:grid-cols-2 sm:gap-0 lg:grid-cols-[1fr_1fr_0.8fr_auto] lg:items-center lg:p-6">
        <label className="flex flex-col gap-2 border-b border-border px-3 py-2 text-[10px] font-semibold tracking-[0.13em] text-text-secondary lg:border-b-0 lg:border-r">CHECK IN<input required name="checkIn" type="date" className="w-full bg-transparent text-sm font-normal tracking-normal text-foreground outline-none" /></label>
        <label className="flex flex-col gap-2 border-b border-border px-3 py-2 text-[10px] font-semibold tracking-[0.13em] text-text-secondary lg:border-b-0 lg:border-r">CHECK OUT<input required name="checkOut" type="date" className="w-full bg-transparent text-sm font-normal tracking-normal text-foreground outline-none" /></label>
        <label className="flex flex-col gap-2 px-3 py-2 text-[10px] font-semibold tracking-[0.13em] text-text-secondary">GUESTS<select name="guests" defaultValue="2 guests" className="w-full bg-transparent text-sm font-normal tracking-normal text-foreground outline-none"><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></label>
        <button type="submit" className="flex min-h-12 items-center justify-center gap-4 bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover">Check availability <ArrowRight size={16} /></button>
      </form>
      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-text-secondary"><Sparkles size={14} className="text-[#a78658]" /> Direct enquiries and personal recommendations, with no booking fees.</p>
    </section>
  );
}
