"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { guestOptions } from "@/constants/booking";
import { rooms } from "@/constants/rooms";
import { SITE, whatsappLink } from "@/constants/site";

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

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function openWhatsapp(message: string) {
  const url = whatsappLink(message);
  const opened = window.open(url, "_blank");
  if (opened) opened.opener = null;
  else window.location.assign(url);
}

type Start = { checkIn?: string; checkOut?: string; guests?: string; room?: string };

function Fields({ start }: { start: Start }) {
  const [checkIn, setCheckIn] = useState(parseDate(start.checkIn ?? ""));
  const [checkOut, setCheckOut] = useState(parseDate(start.checkOut ?? ""));
  const [guests, setGuests] = useState(guestOptions.find((option) => option === start.guests) ?? "2 guests");
  const [room, setRoom] = useState(rooms.find((option) => option.slug === start.room)?.name ?? "Any room");
  const [error, setError] = useState("");

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const from = parseDate(checkIn);
    const to = parseDate(checkOut);
    if (!from || !to) return setError("Choose both a check-in and a check-out date");
    if (from < today()) return setError("Check-in can't be in the past");
    if (to <= from) return setError("Check-out has to be after check-in");
    setError("");
    openWhatsapp(
      `Hello ${SITE.name}, I would like to check availability for a stay.\n\nCheck-in: ${from}\nCheck-out: ${to}\nGuests: ${guests}\nRoom: ${room}\n\nPlease let me know if you have a room available and share the total price. Thank you.`,
    );
  }

  return (
    <form onSubmit={send} noValidate className="grid grid-cols-2 gap-4">
      <label className="field min-w-0">
        Check in
        <input
          type="date"
          name="checkIn"
          value={checkIn}
          onChange={(event) => {
            const value = event.target.value;
            setCheckIn(value);
            if (checkOut && value && checkOut <= value) setCheckOut("");
            setError("");
          }}
        />
      </label>
      <label className="field min-w-0">
        Check out
        <input
          type="date"
          name="checkOut"
          min={checkIn || undefined}
          value={checkOut}
          onChange={(event) => {
            setCheckOut(event.target.value);
            setError("");
          }}
        />
      </label>
      <label className="field col-span-2 sm:col-span-1">
        Guests
        <select name="guests" value={guests} onChange={(event) => setGuests(event.target.value)}>
          {guestOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="field col-span-2 sm:col-span-1">
        Room
        <select name="room" value={room} onChange={(event) => setRoom(event.target.value)}>
          <option>Any room</option>
          {rooms.map((option) => (
            <option key={option.slug}>{option.name}</option>
          ))}
        </select>
      </label>
      {error && (
        <p role="alert" className="col-span-2 font-medium text-[#a32a12]">
          {error}
        </p>
      )}
      <button type="submit" className="button col-span-2">
        Ask on WhatsApp
      </button>
      <p className="col-span-2 text-sm text-soft">
        No payment is taken here. WhatsApp opens with your request ready, and nothing is sent until you tap Send.
      </p>
    </form>
  );
}

function FieldsFromUrl() {
  const params = useSearchParams();
  const start = {
    checkIn: params.get("checkIn") ?? "",
    checkOut: params.get("checkOut") ?? "",
    guests: params.get("guests") ?? "",
    room: params.get("room") ?? "",
  };
  return <Fields key={JSON.stringify(start)} start={start} />;
}

export function BookingFields({ fromUrl = false }: { fromUrl?: boolean }) {
  return fromUrl ? <FieldsFromUrl /> : <Fields start={{}} />;
}

export default function BookingPageContent({ fields }: { fields: ReactNode }) {
  function sendQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    openWhatsapp(
      `Hello ${SITE.name}, my name is ${form.get("name")}. You can reach me at ${form.get("contact")}. ${form.get("message")}`,
    );
  }

  return (
    <>
      <section className="wrap pb-20 md:pb-28" aria-label="Your dates">
        <div className="max-w-[720px] rounded-2xl bg-mist p-5 md:p-10">{fields}</div>
      </section>
      <section id="contact" className="border-t border-line">
        <div className="wrap band grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2>Ask the host a question</h2>
            <p className="mt-5 text-soft">Call, email or send a WhatsApp message. The host will get back to you personally.</p>
            <div className="mt-6 flex flex-col items-start gap-1">
              {SITE.phones.map((phone) => (
                <a key={phone.href} href={phone.href} className="link py-1 text-lg tabular-nums">
                  {phone.label}
                </a>
              ))}
              <a href={`mailto:${SITE.email}`} className="link break-all py-1">
                {SITE.email}
              </a>
            </div>
            <address className="mt-6 not-italic text-soft">{SITE.address.full}</address>
          </div>
          <form onSubmit={sendQuestion} className="grid gap-4">
            <label className="field">
              Your name
              <input name="name" autoComplete="name" required />
            </label>
            <label className="field">
              Phone or email
              <input name="contact" required />
            </label>
            <label className="field">
              Your question
              <textarea name="message" rows={4} required />
            </label>
            <button type="submit" className="button">
              Send on WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
