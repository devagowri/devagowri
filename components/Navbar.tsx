import Link from "next/link";
import Brand from "@/components/Brand";
import MobileMenu from "@/components/MobileMenu";
import { navLinks } from "@/constants/NavConstants";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="font-medium text-soft transition-colors hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/booking" className="button hidden sm:inline-flex">
            Check dates
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
