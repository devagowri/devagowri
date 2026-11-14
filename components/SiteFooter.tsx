import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import Brand from "@/components/Brand";

const details = [
  ["EMAIL", "rajimanthra1975@gmail.com"],
  ["FULL ADDRESS", "Manthara, Varkala, Edava, Keralam 695311"],
  ["SOCIAL MEDIA", "[Add your Instagram or Facebook]"],
  ["CHECK-IN / CHECK-OUT", "[Add your check-in and check-out times]"],
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#f0efe8] px-6 py-9 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl"><div className="grid gap-5 border-b border-[#d9dcd2] pb-7 sm:grid-cols-3 sm:items-center"><Brand /><p className="font-serif text-base leading-6 text-text-secondary">A private service villa in Varkala,<br />made for the moments in between.</p><div className="text-sm text-text-secondary sm:justify-self-end"><span>Have a question?</span><div className="mt-2 flex flex-col gap-2"><a className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary" href="tel:+919495860071">94958 60071 <Phone size={14} /></a><a className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary" href="tel:+919744751388">97447 51388 <Phone size={14} /></a></div></div></div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 border-b border-[#d9dcd2] py-6 sm:grid-cols-4">{details.map(([label, value]) => <div key={label}><span className="text-[10px] tracking-[0.12em] text-text-secondary">{label}</span><p className="mt-2 text-xs text-foreground">{value}</p></div>)}</div>
        <div className="flex flex-wrap justify-between gap-3 pt-4 text-[9px] tracking-[0.12em] text-text-secondary"><span>© 2026 DEVAGOWRI OCEAN VIEW · SERVICE VILLA</span><span>VARKALA, KERALA, INDIA</span><Link className="inline-flex items-center gap-1 text-primary" href="/#location">FIND US ON MAPS <ArrowUpRight size={13} /></Link></div>
      </div>
    </footer>
  );
}
