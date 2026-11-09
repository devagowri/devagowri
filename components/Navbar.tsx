import { navLinks } from "@/constants/NavConstants";
import Link from "next/link";


export default function Navbar() {
    return (
        <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl">
            <div className="flex items-center justify-between rounded-full border border-border bg-white/90 backdrop-blur-xl px-6 py-2 shadow-sm">

                <Link href="/" className="text-2xl font-semibold tracking-tight text-foreground">
                    Stay<span className="text-primary">Nest.</span>
                </Link>

                <nav className="hidden md:block">
                    <ul className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Link
                    href="#booking"
                    className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-hover hover:shadow-md"
                >
                    Book a room
                </Link>

            </div>
        </header>
    );
}