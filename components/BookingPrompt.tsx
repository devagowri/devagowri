import Link from "next/link";
import { SITE, whatsappLink } from "@/constants/site";

export default function BookingPrompt() {
  return (
    <section className="bg-mist">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-14">
        <h2 className="!text-[1.75rem]">Ask the host about your dates</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/booking" className="button">
            Check dates
          </Link>
          <a
            href={whatsappLink(`Hello ${SITE.name}, I have a question about a stay.`)}
            target="_blank"
            rel="noreferrer"
            className="button button-quiet"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
