import { ExternalLink, MapPin, MessageCircle, Phone, Mail } from "lucide-react";
import { INFO } from "../data";
import Reveal from "./Reveal";

export default function Contact() {
  const waLink = `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(
    "Hello Restaurant Al Baraka (demo)! I have a question."
  )}`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(INFO.mapQuery)}`;

  const rows = [
    { icon: Phone, label: "Phone", value: INFO.phone, href: INFO.phoneHref },
    { icon: Mail, label: "Email", value: INFO.email, href: `mailto:${INFO.email}` },
    { icon: MapPin, label: "Address", value: INFO.address, href: mapsLink },
  ];

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Contact</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-green-900 sm:text-5xl">Find us in Tangier</h2>
          <p className="mt-3 text-xs text-gray-400">Demo contact details — the phone number and address are fictional.</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <Reveal className="space-y-4 lg:col-span-2">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={label === "Address" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-green-50/60 p-5 transition hover:-translate-y-0.5 hover:border-green-200 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-700 text-white">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-orange-500">{label}</span>
                  <span className="mt-0.5 block font-medium text-gray-800">{value}</span>
                </span>
              </a>
            ))}

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-95"
            >
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
            <a
              href={INFO.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border-2 border-green-700 px-6 py-3 font-semibold text-green-700 transition hover:bg-green-700 hover:text-white"
            >
              <Phone size={18} /> Call us
            </a>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-3">
            <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-lg">
              <iframe
                title="Map of Tangier, Morocco"
                src={`https://www.google.com/maps?q=${encodeURIComponent(INFO.mapQuery)}&output=embed`}
                className="h-80 w-full sm:h-[26rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-green-700 hover:text-orange-500"
            >
              Open in Google Maps <ExternalLink size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
