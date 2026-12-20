import { ArrowUp } from "lucide-react";
import Logo from "./Logo";
import { INFO } from "../data";

export default function Footer() {
  return (
    <footer className="bg-green-950 py-12 text-green-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div>
          <Logo light />
          <p className="mt-3 max-w-xs text-sm text-green-300">{INFO.address}</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {["Menu", "About", "Hours", "Contact", "Reservation"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-orange-300">
              {l}
            </a>
          ))}
        </nav>
        <a
          href="#home"
          aria-label="Back to top"
          className="rounded-full bg-orange-500 p-3 text-white transition hover:-translate-y-1 hover:bg-orange-600"
        >
          <ArrowUp size={20} />
        </a>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-green-800 px-4 pt-6 text-center text-xs text-green-400 sm:px-6">
        © {new Date().getFullYear()} Restaurant Al Baraka — <strong>Demo website</strong>. All restaurant names,
        prices, phone numbers and addresses are fictional. Photos from Pexels.
      </div>
    </footer>
  );
}
