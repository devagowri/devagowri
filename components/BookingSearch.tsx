import { guestOptions } from "@/constants/booking";

export default function BookingSearch() {
  return (
    <div className="border-b border-line bg-page">
      <form
        action="/booking"
        method="get"
        aria-label="Check dates"
        className="wrap grid grid-cols-2 items-end gap-3 py-6 md:grid-cols-[1fr_1fr_1fr_auto] md:gap-4"
      >
        <label className="field min-w-0">
          Check in
          <input required name="checkIn" type="date" />
        </label>
        <label className="field min-w-0">
          Check out
          <input required name="checkOut" type="date" />
        </label>
        <label className="field col-span-2 md:col-span-1">
          Guests
          <select name="guests" defaultValue="2 guests">
            {guestOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="button col-span-2 md:col-span-1">
          Check dates
        </button>
      </form>
    </div>
  );
}
