import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { INFO, MENU, formatMAD } from "../data";

export type Cart = Record<string, number>;

export default function CartDrawer({
  open,
  cart,
  onClose,
  onChange,
  onClear,
}: {
  open: boolean;
  cart: Cart;
  onClose: () => void;
  onChange: (id: string, delta: number) => void;
  onClear: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const lines = MENU.filter((m) => cart[m.id]).map((m) => ({ ...m, qty: cart[m.id] }));
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);

  const sendWhatsApp = () => {
    const text =
      `Hello Al Baraka (demo)! I'd like to order:\n` +
      lines.map((l) => `• ${l.qty} x ${l.name} — ${l.qty * l.price} MAD`).join("\n") +
      `\n\nTotal: ${total} MAD`;
    window.open(`https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your order">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-green-900">
            <ShoppingBag size={20} /> Your Order
          </h2>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center text-gray-500">
            <ShoppingBag size={48} className="text-green-200" />
            <p>Your order is empty. Pick something delicious from the menu!</p>
            <a
              href="#menu"
              onClick={onClose}
              className="rounded-full bg-green-700 px-6 py-2.5 font-semibold text-white hover:bg-green-800"
            >
              Browse Menu
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-gray-100 overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={l.id} className="flex items-center gap-3 py-4">
                  <img src={l.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-green-900">{l.name}</p>
                    <p className="text-sm text-orange-600">{formatMAD(l.price)}</p>
                    <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-gray-200">
                      <button
                        onClick={() => onChange(l.id, -1)}
                        aria-label="Decrease"
                        className="rounded-full p-1.5 hover:bg-gray-100"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-5 text-center text-sm font-semibold">{l.qty}</span>
                      <button
                        onClick={() => onChange(l.id, 1)}
                        aria-label="Increase"
                        className="rounded-full p-1.5 hover:bg-gray-100"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="font-bold text-gray-800">{formatMAD(l.qty * l.price)}</p>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-gray-100 p-5">
              <div className="flex items-center justify-between text-lg font-bold text-green-900">
                <span>Total</span>
                <span>{formatMAD(total)}</span>
              </div>
              <button
                onClick={sendWhatsApp}
                className="w-full rounded-full bg-[#25D366] py-3 font-semibold text-white transition hover:brightness-95"
              >
                Send order on WhatsApp
              </button>
              <button
                onClick={onClear}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                <Trash2 size={15} /> Clear order
              </button>
              <p className="text-center text-xs text-gray-400">Demo only — the WhatsApp number is fictional.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
