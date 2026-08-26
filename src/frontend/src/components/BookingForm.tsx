import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useGetServices, useSubmitBookingRequest } from "../hooks/useQueries";

const inputClasses =
  "w-full rounded-xl border border-cream/20 bg-cream/10 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-clay focus:outline-none focus:ring-1 focus:ring-clay";

export default function BookingForm() {
  const { data: services = [] } = useGetServices();
  const submitBooking = useSubmitBookingRequest();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) return;

    await submitBooking.mutateAsync({
      name: name.trim(),
      contact: contact.trim(),
      service,
      preferredTime: preferredTime.trim(),
      message: message.trim(),
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        id="book"
        className="flex flex-col items-center justify-center rounded-3xl bg-cream/10 p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-clay" />
        <h3 className="mt-5 font-serif text-2xl font-medium">Request sent!</h3>
        <p className="mt-3 max-w-sm text-cream/75">
          Thanks, {name.trim()}. We'll get back to you shortly to confirm your
          visit.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setContact("");
            setService("");
            setPreferredTime("");
            setMessage("");
          }}
          className="mt-6 text-sm font-semibold text-clay underline-offset-4 hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      id="book"
      onSubmit={handleSubmit}
      className="rounded-3xl bg-cream/10 p-8"
    >
      <h3 className="font-serif text-2xl font-medium">Request a booking</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-cream/75">
            Your name *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-cream/75">
            Phone or email *
          </span>
          <input
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="(503) 555-0000"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-cream/75">
            Service
          </span>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClasses}
          >
            <option value="" className="text-espresso">
              Not sure yet
            </option>
            {services.map((option) => (
              <option
                key={option.id.toString()}
                value={option.name}
                className="text-espresso"
              >
                {option.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-cream/75">
            Preferred time
          </span>
          <input
            type="text"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="Thursday after 5pm"
            className={inputClasses}
          />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-medium text-cream/75">
          Anything else?
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="First visit, curly hair, thinking about going shorter…"
          className={inputClasses}
        />
      </label>
      {submitBooking.isError && (
        <p className="mt-4 text-sm text-red-300">
          Something went wrong sending your request. Please try again.
        </p>
      )}
      <button
        type="submit"
        disabled={submitBooking.isPending}
        className="mt-6 w-full rounded-full bg-clay px-7 py-3.5 font-semibold text-cream transition-colors hover:bg-clay-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitBooking.isPending ? "Sending…" : "Send booking request"}
      </button>
      <p className="mt-3 text-center text-xs text-cream/50">
        No account needed. We only use your details to confirm the booking.
      </p>
    </form>
  );
}
