import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Brand from "@/components/Brand";

const links = [
    { label: "The stay", href: "/#about" },
    { label: "Rooms", href: "/#rooms" },
    { label: "Gallery", href: "/gallery" },
    { label: "Explore Varkala", href: "/#experiences" },
    { label: "Location", href: "/#location" },
    { label: "Contact", href: "/booking#contact" },
];

export default function Navbar() {
    return (
        <>
            <header className="relative z-30 flex h-[76px] items-center justify-between bg-background px-5 sm:px-10 lg:px-16">
                <Brand />
                <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
                    {links.map((link) => <Link key={link.href} className="text-sm text-text-secondary transition-colors hover:text-primary" href={link.href}>{link.label}</Link>)}
                </nav>
                <div className="ml-auto flex items-center gap-3 md:ml-0">
                    <Link href="/booking" className="flex items-center gap-2 bg-primary px-3 py-3 text-xs font-semibold !text-white transition-colors hover:bg-primary-hover sm:px-5">Check availability <ArrowUpRight size={15} /></Link>
                </div>
            </header>
        </>
    );
}
