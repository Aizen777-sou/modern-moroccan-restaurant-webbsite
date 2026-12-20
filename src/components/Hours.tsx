import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { HOURS } from "../data";
import Reveal from "./Reveal";
import { cn } from "../utils/cn";

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export default function Hours() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  // JS: 0 = Sunday. HOURS: 0 = Monday.
  const todayIdx = (now.getDay() + 6) % 7;
  const today = HOURS[todayIdx];
  const mins = now.getHours() * 60 + now.getMinutes();
  const isOpen = mins >= toMin(today.open) && mins <= toMin(today.close);

  return (
    <section id="hours" className="relative overflow-hidden bg-green-800 py-20 text-white sm:py-24">
      <div className="zellige absolute inset-0" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">Opening Hours</p>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Come and dine with us</h2>
          <div
            className={cn(
              "mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold",
              isOpen ? "bg-white text-green-800" : "bg-orange-500 text-white"
            )}
          >
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                isOpen ? "animate-pulse bg-green-500" : "bg-white"
              )}
            />
            {isOpen ? `Open now · until ${today.close}` : "Closed right now"}
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-10 overflow-hidden rounded-3xl bg-white text-gray-800 shadow-2xl">
          <ul>
            {HOURS.map((h, i) => (
              <li
                key={h.day}
                className={cn(
                  "flex items-center justify-between px-6 py-4 sm:px-8",
                  i !== HOURS.length - 1 && "border-b border-gray-100",
                  i === todayIdx && "bg-orange-50 font-semibold text-orange-700"
                )}
              >
                <span className="flex items-center gap-3">
                  <Clock size={16} className={i === todayIdx ? "text-orange-500" : "text-green-600"} />
                  {h.day}
                  {i === todayIdx && (
                    <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white">
                      Today
                    </span>
                  )}
                </span>
                <span>
                  {h.open} – {h.close === "23:59" ? "00:00" : h.close}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-4 text-center text-xs text-green-200">Demo opening hours — fictional.</p>
      </div>
    </section>
  );
}
