import { useEffect, useState } from "react";
import { Menu as MenuIcon, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import { cn } from "../utils/cn";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#hours", label: "Hours" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ cartCount, onCart }: { cartCount: number; onCart: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const ids = [...LINKS.map((l) => l.href.slice(1)), "reservation"];
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) current = id;
      }
      setActive("#" + current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-6 z-40 transition-all duration-300",
        solid ? "bg-white/95 shadow-md backdrop-blur" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" onClick={() => setOpen(false)} aria-label="Restaurant Al Baraka - home">
          <Logo light={!solid} />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                solid
                  ? active === l.href
                    ? "bg-green-50 text-green-700"
                    : "text-gray-700 hover:text-green-700"
                  : active === l.href
                    ? "bg-white/20 text-white"
                    : "text-white/90 hover:text-white"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onCart}
            aria-label={`Open order (${cartCount} items)`}
            className={cn(
              "relative rounded-full p-2.5 transition-colors",
              solid ? "text-green-800 hover:bg-green-50" : "text-white hover:bg-white/15"
            )}
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 animate-pop items-center justify-center rounded-full bg-orange-500 px-1 text-[11px] font-bold text-white"
              >
                {cartCount}
              </span>
            )}
          </button>
          <a
            href="#reservation"
            className="hidden rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 hover:shadow-md sm:inline-block"
          >
            Book a Table
          </a>
          <button
            className={cn(
              "rounded-full p-2.5 md:hidden",
              solid ? "text-green-800" : "text-white"
            )}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden bg-white transition-all duration-300 md:hidden",
          open ? "max-h-96 border-t border-gray-100" : "max-h-0"
        )}
      >
        <nav className="flex flex-col px-4 py-3" aria-label="Mobile">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-lg px-3 py-3 font-medium",
                active === l.href ? "bg-green-50 text-green-700" : "text-gray-700"
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservation"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-orange-500 px-5 py-3 text-center font-semibold text-white"
          >
            Book a Table
          </a>
        </nav>
      </div>
    </header>
  );
}
