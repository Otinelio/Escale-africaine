import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { buildReservationMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/_public/reserve")({
  head: () => ({
    meta: [
      { title: "Réserver une table — L'Escale Africaine" },
      { name: "description", content: "Réservez votre table à L'Escale Africaine, restaurant africain à Lomé." },
      { property: "og:title", content: "Réservation — L'Escale Africaine" },
      { property: "og:description", content: "Une table pour deux ou pour vingt — réservez en ligne." },
    ],
  }),
  component: ReservePage,
});

function ReservePage() {
  const [f, setF] = useState({ name: "", phone: "", date: "", time: "", people: "2", note: "" });
  return (
    <div className="pt-24" style={{ background: "var(--color-cream)" }}>
      <section className="relative h-72 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(65,90,59,0.65)" }} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 flex h-full items-center justify-center text-center text-white">
          <div>
            <h1 className="font-display text-5xl sm:text-6xl">Réserver une table</h1>
            <p className="mt-2 font-display text-lg italic" style={{ color: "var(--color-beige)" }}>Nous vous attendons</p>
          </div>
        </motion.div>
      </section>

      <div className="mx-auto max-w-2xl px-6 py-16">
        <form
          onSubmit={(e) => { e.preventDefault(); window.open(buildWhatsAppUrl(buildReservationMessage(f)), "_blank"); }}
          className="grid gap-4 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 sm:grid-cols-2"
        >
          {[
            { k: "name", label: "Nom & Prénom", type: "text" },
            { k: "phone", label: "Téléphone", type: "tel" },
            { k: "date", label: "Date", type: "date" },
            { k: "time", label: "Heure", type: "time" },
            { k: "people", label: "Personnes", type: "number" },
          ].map((field) => (
            <div key={field.k}>
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>{field.label}</label>
              <input
                type={field.type} required value={f[field.k as keyof typeof f]}
                onChange={(e) => setF({ ...f, [field.k]: e.target.value })}
                className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
                style={{ borderColor: "var(--color-border)" }}
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Note (optionnel)</label>
            <textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]" style={{ borderColor: "var(--color-border)" }} />
          </div>
          <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>
            <MessageCircle className="h-4 w-4" /> Confirmer la réservation
          </button>
        </form>
      </div>
    </div>
  );
}
