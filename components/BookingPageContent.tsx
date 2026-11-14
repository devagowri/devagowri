"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Brand from "@/components/Brand";

const WHATSAPP_NUMBER = "919495860071";

function parseDate(value: string) {
  const trimmed = value.trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  const dmy = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(trimmed);
  const parts = iso
    ? [Number(iso[1]), Number(iso[2]), Number(iso[3])]
    : dmy
      ? [Number(dmy[3]), Number(dmy[2]), Number(dmy[1])]
      : null;

  if (!parts) return "";
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return "";
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

type DateFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
};

function DateField({ label, value, onChange, min }: DateFieldProps) {
  return (
    <label className="flex flex-col gap-2 text-[10px] font-semibold tracking-[0.12em] text-text-secondary">
      {label}
      <span className="relative block">
        <input
          aria-label={label}
          type="date"
          min={min}
          required
          value={value}
          onInput={(event) => onChange(event.currentTarget.value)}
          onChange={(event) => onChange(event.currentTarget.value)}
          className="peer h-12 w-full border border-border bg-background px-3 text-sm font-normal tracking-normal text-foreground [color-scheme:light]"
        />
      </span>
    </label>
  );
}

function BookingForm() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 guests");
  const [formError, setFormError] = useState("");

  const checkInDate = parseDate(checkIn);
  const checkOutDate = parseDate(checkOut);
  const datesValid = Boolean(
    checkInDate && checkOutDate && checkOutDate > checkInDate
  );

  const whatsappHref = datesValid
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hello Devagowri Ocean View Service Villa! I would like to check availability for a stay.\n\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\n\nPlease let me know if you have a room available and share the total price. Thank you!`
    )}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = `Hello Devagowri Ocean View Service Villa, my name is ${form.get("name")}. You can reach me at ${form.get("contact")}. ${form.get("message")}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!whatsappWindow) window.location.assign(whatsappUrl);
  }

  function checkAvailability(event: MouseEvent<HTMLAnchorElement>) {
    if (!datesValid) {
      event.preventDefault();
      setFormError("Please choose valid dates: check-in today or later, and check-out after check-in.");
      return;
    }
    setFormError("");
  }

  function handleCheckInChange(value: string) {
    setCheckIn(value);
    if (checkOutDate && parseDate(value) && checkOutDate <= parseDate(value)) setCheckOut("");
    setFormError("");
  }

  function handleCheckOutChange(value: string) {
    setCheckOut(value);
    setFormError("");
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="flex h-[76px] items-center justify-between border-b border-border px-5 sm:px-10 lg:px-16">
        <Brand />
        <Link className="inline-flex items-center gap-2 text-xs text-text-secondary sm:text-sm" href="/">
          <ArrowLeft size={16} /> Back to the service villa
        </Link>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-[0.16em] text-primary">A GOOD STAY STARTS HERE</span>
          <h1 className="mt-4 font-serif text-5xl leading-tight tracking-[-0.05em] sm:text-6xl">
            Make room for <em className="font-normal text-[#a98558]">Varkala.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
            Tell us when you&apos;re coming. We&apos;ll check with the service villa and get back to you personally.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
          <section className="bg-white p-6 shadow-[0_16px_45px_rgba(38,59,50,0.07)] sm:p-9">
            <div className="mb-7 flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center bg-secondary text-primary">
                <CalendarDays size={19} />
              </span>
              <div>
                <span className="text-[10px] tracking-[0.14em] text-text-secondary">YOUR STAY</span>
                <h2 className="mt-1 font-serif text-2xl">Check availability</h2>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <DateField label="CHECK IN" value={checkIn} onChange={handleCheckInChange} />
              <DateField
                label="CHECK OUT"
                value={checkOut}
                onChange={handleCheckOutChange}
                min={checkInDate || undefined}
              />

              <label className="flex flex-col gap-2 text-[10px] font-semibold tracking-[0.12em] text-text-secondary sm:col-span-2">
                GUESTS
                <select
                  name="guests"
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                  className="h-12 border border-border bg-background px-3 text-sm font-normal tracking-normal text-foreground"
                >
                  <option>1 guest</option>
                  <option>2 guests</option>
                  <option>3 guests</option>
                  <option>4 guests</option>
                  <option>5+ guests</option>
                </select>
              </label>

              {formError && (
                <p role="alert" className="mt-3 text-sm text-red-700 sm:col-span-2">
                  {formError}
                </p>
              )}

              <p className="text-xs leading-5 text-text-secondary sm:col-span-2">
                Selected dates: {checkIn || "Choose check-in"} → {checkOut || "Choose check-out"} · {guests}
              </p>

              <a
                href={whatsappHref}
                onClick={checkAvailability}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex h-12 w-full items-center justify-center gap-3 bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:col-span-2"
              >
                Check availability <ArrowRight size={16} />
              </a>

              <p className="text-xs leading-5 text-text-secondary sm:col-span-2">
                No payment is taken here. WhatsApp will open with your request ready; tap Send to message the host.
              </p>
            </div>
          </section>

          <aside className="relative min-h-[350px] overflow-hidden bg-foreground text-white">
            <Image
              src="/bedroom2.jpg"
              alt="A comfortable room at Devagowri Ocean View Service Villa"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover opacity-45"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground via-foreground/90 to-transparent p-7 sm:p-9">
              <span className="text-[10px] tracking-[0.16em] text-white/75">DEVAGOWRI OCEAN VIEW · SERVICE VILLA</span>
              <h2 className="mt-3 font-serif text-4xl leading-tight">
                A warm welcome
                <br />
                in Varkala.
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
                Thoughtful rooms, a personal welcome, and the coast at your own pace.
              </p>
              <Link className="mt-5 inline-flex items-center gap-2 border-b border-white/50 pb-2 text-sm" href="/#rooms">
                Explore the rooms <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>
        </div>

        <section id="contact" className="mt-16 grid gap-8 border-t border-border pt-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <span className="text-xs font-semibold tracking-[0.15em] text-primary">A QUESTION BEFORE YOU BOOK?</span>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.04em] sm:text-5xl">
              We&apos;re here to <em className="font-normal text-[#a98558]">help.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-text-secondary">
              Share a little about your trip and the host will get back to you personally.
            </p>
            <a className="mt-6 flex items-center gap-3 text-sm text-primary" href="tel:+919495860071">
              <Phone size={17} />
              94958 60071
            </a>
            <a className="mt-4 flex items-center gap-3 text-sm text-text-secondary hover:text-primary" href="mailto:rajimanthra1975@gmail.com">
              <Mail size={16} />
              rajimanthra1975@gmail.com
            </a>
            <p className="mt-4 flex items-center gap-3 text-sm text-text-secondary">
              <MapPin size={16} />
              Manthara, Varkala, Edava, Keralam 695311
            </p>
          </div>

          <form onSubmit={submitContact} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-xs text-text-secondary">
              Your name
              <input
                name="name"
                autoComplete="name"
                required
                placeholder="Name"
                className="h-12 border border-border bg-white px-3 text-sm text-foreground outline-primary"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs text-text-secondary">
              Phone or email
              <input
                name="contact"
                autoComplete="email"
                required
                placeholder="How can we reach you?"
                className="h-12 border border-border bg-white px-3 text-sm text-foreground outline-primary"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs text-text-secondary">
              Message
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell us about your stay or question"
                className="resize-y border border-border bg-white p-3 text-sm text-foreground outline-primary"
              />
            </label>
            <button type="submit" className="flex h-12 items-center justify-center gap-2 bg-primary text-sm font-semibold text-white hover:bg-primary-hover">
              Send enquiry on WhatsApp <MessageCircle size={16} />
            </button>
            <small className="text-xs text-text-secondary">This opens WhatsApp with your message ready to send.</small>
          </form>
        </section>
      </div>

      <footer className="flex flex-wrap justify-between gap-3 border-t border-border px-5 py-5 text-[10px] tracking-[0.12em] text-text-secondary sm:px-10 lg:px-16">
        <span>© 2026 DEVAGOWRI OCEAN VIEW · SERVICE VILLA</span>
        <span>VARKALA, KERALA, INDIA</span>
        <Link href="/" className="inline-flex items-center gap-1 text-primary">
          RETURN HOME <ArrowUpRight size={13} />
        </Link>
      </footer>
    </main>
  );
}

export default function BookingPageContent() {
  return <BookingForm />;
}
