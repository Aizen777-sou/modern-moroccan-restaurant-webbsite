import { useState, type FormEvent } from "react";
import { CalendarDays, CheckCircle2, Minus, Plus, User, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "../utils/cn";

interface Booking {
  name: string;
  phone: string;
  date: string;
  guests: number;
}

const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export default function Reservation() {
  const [form, setForm] = useState<Booking>({ name: "", phone: "", date: "", guests: 2 });
  const [errors, setErrors] = useState<Partial<Record<keyof Booking, string>>>({});
  const [done, setDone] = useState<Booking | null>(null);

  const set = <K extends keyof Booking>(k: K, v: Booking[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (form.name.trim().length < 2) err.name = "Please enter your name.";
    if (!/^[+\d][\d\s\-()]{7,}$/.test(form.phone.trim())) err.phone = "Please enter a valid phone number.";
    if (!form.date) err.date = "Please choose a date.";
    else if (form.date < today()) err.date = "Date cannot be in the past.";
    setErrors(err);
    if (Object.keys(err).length) return;

    try {
      const prev = JSON.parse(localStorage.getItem("albaraka-demo-bookings") || "[]");
      localStorage.setItem("albaraka-demo-bookings", JSON.stringify([...prev, { ...form, createdAt: Date.now() }]));
    } catch {
      /* storage unavailable – ignore */
    }
    setDone(form);
  };

  const reset = () => {
    setForm({ name: "", phone: "", date: "", guests: 2 });
    setDone(null);
  };

  const inputCls = (bad?: string) =>
    cn(
      "w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-gray-800 outline-none transition focus:ring-2",
      bad ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:border-green-600 focus:ring-green-200"
    );

  return (
    <section id="reservation" className="bg-orange-50 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="grid md:grid-cols-5">
            <div className="zellige relative bg-green-800 p-8 text-white sm:p-10 md:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">Reservation</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Book your table</h2>
              <p className="mt-4 text-green-100">
                Reserve a table for lunch or dinner and we’ll be ready for you. We’ll confirm by phone.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-green-100">
                <li>✓ Free, instant request</li>
                <li>✓ Groups of up to 20 welcome</li>
                <li>✓ Family &amp; vegetarian friendly</li>
              </ul>
              <p className="mt-8 text-xs text-green-300">
                Demo form — bookings are stored only in your browser and not sent to any restaurant.
              </p>
            </div>

            <div className="p-8 sm:p-10 md:col-span-3">
              {done ? (
                <div className="flex h-full animate-pop flex-col items-center justify-center py-6 text-center">
                  <CheckCircle2 size={64} className="text-green-600" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-green-900">Reservation received!</h3>
                  <p className="mt-3 text-gray-600">
                    Thank you, <strong>{done.name}</strong>. Table for <strong>{done.guests}</strong>{" "}
                    {done.guests === 1 ? "guest" : "guests"} on{" "}
                    <strong>
                      {new Date(done.date + "T12:00:00").toLocaleDateString("en-GB", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </strong>
                    . We’ll call you on {done.phone} to confirm.
                  </p>
                  <button
                    onClick={reset}
                    className="mt-6 rounded-full bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
                  >
                    Make another reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-5">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                      Full name
                    </label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600" />
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="Your name"
                        className={inputCls(errors.name)}
                      />
                    </div>
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-gray-700">
                      Phone number
                    </label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600" />
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        placeholder="+212 6XX-XXXXXX"
                        className={inputCls(errors.phone)}
                      />
                    </div>
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Date
                      </label>
                      <div className="relative">
                        <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600" />
                        <input
                          id="date"
                          type="date"
                          min={today()}
                          value={form.date}
                          onChange={(e) => set("date", e.target.value)}
                          className={inputCls(errors.date)}
                        />
                      </div>
                      {errors.date && <p className="mt-1 text-sm text-red-500">{errors.date}</p>}
                    </div>

                    <div>
                      <span className="mb-1.5 block text-sm font-medium text-gray-700">Number of guests</span>
                      <div className="flex items-center justify-between rounded-xl border border-gray-200 px-2 py-1.5">
                        <button
                          type="button"
                          onClick={() => set("guests", Math.max(1, form.guests - 1))}
                          aria-label="Fewer guests"
                          className="rounded-lg p-2 text-green-700 hover:bg-green-50"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="font-semibold" aria-live="polite">
                          {form.guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => set("guests", Math.min(20, form.guests + 1))}
                          aria-label="More guests"
                          className="rounded-lg p-2 text-green-700 hover:bg-green-50"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-orange-500 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600"
                  >
                    Reserve Table
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
