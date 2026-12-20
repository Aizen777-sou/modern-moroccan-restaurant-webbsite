import { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Hours from "./components/Hours";
import Contact from "./components/Contact";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";
import CartDrawer, { type Cart } from "./components/CartDrawer";
import { MessageCircle } from "lucide-react";
import { INFO } from "./data";

export default function App() {
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);

  const change = useCallback((id: string, delta: number) => {
    setCart((c) => {
      const qty = (c[id] || 0) + delta;
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const close = useCallback(() => setCartOpen(false), []);

  return (
    <div className="min-h-screen bg-white">
      <div className="fixed inset-x-0 top-0 z-50 bg-orange-500 px-3 py-1 text-center text-[11px] font-medium text-white sm:text-xs">
        Demo website — all restaurant information is fictional
      </div>
      <div className="pt-6">
        <Navbar cartCount={count} onCart={() => setCartOpen(true)} />
        <main>
          <Hero />
          <Menu onAdd={(id) => change(id, 1)} />
          <About />
          <Hours />
          <Reservation />
          <Contact />
        </main>
        <Footer />
      </div>

      <a
        href={`https://wa.me/${INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-14 w-14 animate-float items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        <MessageCircle size={28} />
      </a>

      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={close}
        onChange={change}
        onClear={() => setCart({})}
      />
    </div>
  );
}
