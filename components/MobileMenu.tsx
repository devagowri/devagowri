"use client";

import Link from "next/link";
import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/constants/NavConstants";

export default function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null);

  function close() {
    menu.current?.removeAttribute("open");
  }

  return (
    <details
      ref={menu}
      className="menu lg:hidden"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        close();
        menu.current?.querySelector("summary")?.focus();
      }}
    >
      <summary aria-label="Menu" className="grid h-12 w-12 cursor-pointer touch-manipulation place-items-center rounded-lg transition-colors hover:bg-mist">
        <Menu size={24} strokeWidth={1.75} aria-hidden="true" className="menu-open" />
        <X size={24} strokeWidth={1.75} aria-hidden="true" className="menu-close" />
      </summary>
      <nav
        aria-label="Mobile navigation"
        className="absolute inset-x-0 top-full border-t border-line bg-page px-5 pb-6 pt-2 shadow-[0_16px_24px_rgba(16,39,47,0.08)]"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={close}
            className="flex min-h-14 items-center border-b border-line text-lg font-medium last:border-0"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
