import Link from "next/link";
import { DIRECTIONS_LINK, MAP_QUERY, SITE } from "@/constants/site";

export default function Location() {
  return (
    <section id="location" className="band">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2>Find us in Manthara, Varkala</h2>
          <address className="mt-5 not-italic text-soft">{SITE.address.full}</address>
          <div className="mt-6 flex flex-col items-start gap-1">
            {SITE.phones.map((phone) => (
              <a key={phone.href} href={phone.href} className="link py-1 text-lg tabular-nums">
                {phone.label}
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={DIRECTIONS_LINK} target="_blank" rel="noreferrer" className="button">
              Get directions
            </a>
            <Link href="/how-to-reach" className="button button-quiet">
              By train or flight
            </Link>
          </div>
        </div>
        <div className="photo h-[340px] lg:h-[440px]">
          <iframe
            title={`Map of ${SITE.address.full}`}
            src={`https://www.google.com/maps?q=${MAP_QUERY}&z=14&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
