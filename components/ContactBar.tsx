import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/constants/site";

export default function ContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid h-[72px] grid-cols-[48px_48px_1fr] items-center gap-3 border-t border-line bg-page px-5 md:hidden">
      <a href={SITE.phones[0].href} aria-label="Call the host" className="button button-quiet !px-0">
        <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
      </a>
      <a
        href={whatsappLink(`Hello ${SITE.name}, I have a question about a stay.`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Message the host on WhatsApp"
        className="button button-quiet !px-0"
      >
        <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
      </a>
      <Link href="/booking" className="button">
        Check dates
      </Link>
    </div>
  );
}
