import { ChefHat, Leaf, Heart } from "lucide-react";
import { IMG } from "../data";
import Reveal from "./Reveal";

const FEATURES = [
  { icon: Leaf, title: "Fresh Ingredients", text: "Local vegetables, herbs and spices bought daily." },
  { icon: ChefHat, title: "Family Recipes", text: "Traditional dishes passed down through generations." },
  { icon: Heart, title: "Warm Welcome", text: "Moroccan hospitality for every guest." },
];

export default function About() {
  return (
    <section id="about" className="bg-green-50 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">About Us</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-green-900 sm:text-5xl">
            A family table in the heart of Tangier
          </h2>
          <p className="mt-6 leading-relaxed text-gray-700">
            Restaurant Al Baraka — “the blessing” — is a welcoming place where tradition meets everyday comfort.
            Since opening, our kitchen has served slow-cooked tagines, hand-rolled couscous and charcoal-grilled
            chicken, alongside a few favourites like pizza and sandwiches for those in a hurry.
          </p>
          <p className="mt-4 leading-relaxed text-gray-700">
            Sit down, share a pot of mint tea, and enjoy the flavours of northern Morocco, just steps from the
            sea.
          </p>
          <p className="mt-3 text-xs italic text-gray-400">
            Demo content: this restaurant, its history and details are fictional.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <Icon size={20} />
                </span>
                <h3 className="mt-3 font-semibold text-green-900">{title}</h3>
                <p className="mt-1 text-sm text-gray-600">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="grid grid-cols-2 gap-4">
          <img
            src={IMG.about1}
            alt="Elegant Moroccan dining hall with chandeliers"
            loading="lazy"
            className="row-span-2 h-full w-full rounded-3xl object-cover shadow-lg transition duration-500 hover:scale-[1.02]"
          />
          <img
            src={IMG.about2}
            alt="Candlelit Moroccan table setting"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg transition duration-500 hover:scale-[1.03]"
          />
          <img
            src={IMG.about3}
            alt="Moroccan mint tea served in ornate glasses"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg transition duration-500 hover:scale-[1.03]"
          />
          <img
            src={IMG.about4}
            alt="Lamb tagine with almonds and prunes"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg transition duration-500 hover:scale-[1.03]"
          />
          <img
            src={IMG.about5}
            alt="Traditional Moroccan seating area with tilework"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg transition duration-500 hover:scale-[1.03]"
          />
        </Reveal>
      </div>
    </section>
  );
}
