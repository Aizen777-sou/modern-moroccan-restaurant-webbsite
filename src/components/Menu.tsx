import { useState } from "react";
import { Flame, Plus } from "lucide-react";
import { CATEGORIES, MENU, formatMAD, type Category } from "../data";
import Reveal from "./Reveal";
import { cn } from "../utils/cn";

export default function Menu({ onAdd }: { onAdd: (id: string) => void }) {
  const [cat, setCat] = useState<Category | "All">("All");
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const items = cat === "All" ? MENU : MENU.filter((m) => m.category === cat);

  const add = (id: string) => {
    onAdd(id);
    setJustAdded(id);
    setTimeout(() => setJustAdded((j) => (j === id ? null : j)), 1200);
  };

  return (
    <section id="menu" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Our Menu</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-green-900 sm:text-5xl">
            Taste of Morocco
          </h2>
          <p className="mt-4 text-gray-600">
            Prices in Moroccan Dirhams (MAD). Tap “Add” to build an order and send it to us on WhatsApp.
          </p>
          <p className="mt-2 text-xs text-gray-400">Demo menu &amp; prices — for illustration only.</p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                cat === c
                  ? "border-green-700 bg-green-700 text-white shadow"
                  : "border-gray-200 bg-white text-gray-700 hover:border-green-600 hover:text-green-700"
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div key={cat} className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <article
              key={item.id}
              style={{ animationDelay: `${i * 60}ms` }}
              className="group animate-fade-up overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-green-800">
                  {item.category}
                </span>
                {item.popular && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                    <Flame size={12} /> Popular
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold leading-snug text-green-900">{item.name}</h3>
                  <span className="whitespace-nowrap rounded-lg bg-orange-50 px-2.5 py-1 text-sm font-bold text-orange-600">
                    {formatMAD(item.price)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
                <button
                  onClick={() => add(item.id)}
                  className={cn(
                    "mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition",
                    justAdded === item.id
                      ? "bg-orange-500 text-white"
                      : "bg-green-700 text-white hover:bg-green-800"
                  )}
                >
                  {justAdded === item.id ? (
                    "Added ✓"
                  ) : (
                    <>
                      <Plus size={16} /> Add to order
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
