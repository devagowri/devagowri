import Link from "next/link";
import { navLinks } from "@/constants/NavConstants";
import { MAP_LINK, SITE } from "@/constants/site";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="eave" aria-hidden="true" />
      <div className="wrap grid gap-10 py-14 md:grid-cols-[5fr_3fr_4fr] md:py-20">
        <div>
          <p className="font-display text-2xl">{SITE.name}</p>
          <p className="mt-3 max-w-[32ch] text-white/75">A private homestay with a pool and garden in Varkala, Kerala</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-col items-start gap-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="py-1 text-white/85 transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-2">
          {SITE.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className="py-1 tabular-nums text-white/85 transition-colors hover:text-white">
              {phone.label}
            </a>
          ))}
          <a href={`mailto:${SITE.email}`} className="break-all py-1 text-white/85 transition-colors hover:text-white">
            {SITE.email}
          </a>
          <a href={MAP_LINK} target="_blank" rel="noreferrer" className="py-1 text-white/85 transition-colors hover:text-white">
            {SITE.address.full}
          </a>
        </div>
      </div>
      <div className="wrap">
        <p className="border-t border-white/15 py-6 text-sm text-white/65">© 2026 {SITE.name}</p>
      </div>
    </footer>
  );
}
