import { ArrowDown, MapPin, Star } from "lucide-react";
import { IMG } from "../data";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-green-900">
      <img
        src={IMG.hero}
        alt="Traditional Moroccan tagine served at Restaurant Al Baraka"
        className="absolute inset-0 h-full w-full animate-kenburns object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-900/70 to-green-900/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-24 pt-32 sm:px-6">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-orange-200 backdrop-blur">
            <MapPin size={15} /> Tangier, Morocco
          </p>
          <h1
            className="animate-fade-up font-display text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.1s" }}
          >
            Welcome to <span className="text-orange-400">Restaurant Al Baraka</span>
          </h1>
          <p
            className="mt-3 animate-fade-up font-display text-xl italic text-green-100 sm:text-2xl"
            style={{ animationDelay: "0.2s" }}
          >
            Marhaba! Ahlan wa sahlan — you are home.
          </p>
          <p
            className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-white/90"
            style={{ animationDelay: "0.3s" }}
          >
            Authentic Moroccan cooking made with family recipes, fresh spices and love. From slow-cooked
            tagines to fragrant couscous and the perfect glass of mint tea.
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "0.4s" }}
          >
            <a
              href="#menu"
              className="rounded-full bg-orange-500 px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-orange-900/30 transition hover:-translate-y-0.5 hover:bg-orange-600"
            >
              View Menu
            </a>
            <a
              href="#reservation"
              className="rounded-full border-2 border-white/80 px-8 py-3.5 text-center text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-green-800"
            >
              Reserve a Table
            </a>
          </div>

          <div
            className="mt-10 flex animate-fade-up items-center gap-3 text-sm text-white/80"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex text-orange-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <span>Loved by locals &amp; travellers (demo rating)</span>
          </div>
        </div>
      </div>

      <a
        href="#menu"
        aria-label="Scroll to menu"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-float rounded-full border border-white/50 p-2 text-white"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
