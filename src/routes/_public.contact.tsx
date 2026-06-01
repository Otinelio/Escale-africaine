import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { useState } from "react";
import { buildContactMessage, buildReservationMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { isOpenNow } from "@/lib/storage";

export const Route = createFileRoute("/_public/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Localisation — L'Escale Africaine" },
      { name: "description", content: "Adresse, horaires et contact de L'Escale Africaine à Lomé, Togo." },
      { property: "og:title", content: "Contact — L'Escale Africaine" },
      { property: "og:description", content: "Venez nous rendre visite à Lomé." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [tab, setTab] = useState<"reserve" | "message">("reserve");
  const open = typeof window !== "undefined" ? isOpenNow() : true;

  const [r, setR] = useState({ name: "", phone: "", date: "", time: "", people: "2", note: "" });
  const [m, setM] = useState({ name: "", phone: "", message: "" });

  return (
    <div className="pt-24" style={{ background: "var(--color-cream)" }}>
      <div className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-center font-display text-5xl sm:text-6xl" style={{ color: "var(--color-primary-dark)" }}>Nous contacter</h1>
        <p className="mt-3 text-center" style={{ color: "var(--color-text-muted)" }}>Une question, une réservation ? Nous répondons rapidement.</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                <div>
                  <div className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>Adresse</div>
                  <div className="text-sm" style={{ color: "var(--color-text-muted)" }}>Lomé, Togo</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                <div>
                  <div className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>Téléphone</div>
                  <div className="text-sm" style={{ color: "var(--color-text-muted)" }}>+228 XX XX XX XX</div>
                </div>
              </div>
              <a href={buildWhatsAppUrl("Bonjour L'Escale Africaine !")} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:opacity-80">
                <MessageCircle className="h-5 w-5 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                <div>
                  <div className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>WhatsApp</div>
                  <div className="text-sm underline" style={{ color: "var(--color-text-muted)" }}>Écrire sur WhatsApp</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                <div>
                  <div className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>Horaires</div>
                  <div className="text-sm" style={{ color: "var(--color-text-muted)" }}>Lun–Sam : 10h–22h<br />Dim : 11h–20h</div>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-[color:var(--color-cream)] px-3 py-1 text-xs font-semibold">
                    <span className="inline-block h-2 w-2 rounded-full" style={{ background: open ? "#10B981" : "#6B7280" }} />
                    {open ? "Ouvert maintenant" : "Fermé actuellement"}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl">
              <iframe
                title="Carte Lomé"
                src="https://www.google.com/maps?q=Lome+Togo&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5">
            <div className="flex gap-2 rounded-full bg-[color:var(--color-cream)] p-1">
              {(["reserve", "message"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
                  style={tab === t ? { background: "var(--color-primary)", color: "#fff" } : { color: "var(--color-primary-dark)" }}
                >
                  {t === "reserve" ? "Réserver une table" : "Nous contacter"}
                </button>
              ))}
            </div>

            {tab === "reserve" ? (
              <form
                onSubmit={(e) => { e.preventDefault(); window.open(buildWhatsAppUrl(buildReservationMessage(r)), "_blank"); }}
                className="mt-6 grid gap-4 sm:grid-cols-2"
              >
                <Field label="Nom" value={r.name} onChange={(v) => setR({ ...r, name: v })} required />
                <Field label="Téléphone" value={r.phone} onChange={(v) => setR({ ...r, phone: v })} required />
                <Field label="Date" type="date" value={r.date} onChange={(v) => setR({ ...r, date: v })} required />
                <Field label="Heure" type="time" value={r.time} onChange={(v) => setR({ ...r, time: v })} required />
                <Field label="Personnes" type="number" value={r.people} onChange={(v) => setR({ ...r, people: v })} required />
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Note</label>
                  <textarea rows={3} value={r.note} onChange={(e) => setR({ ...r, note: e.target.value })} className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]" style={{ borderColor: "var(--color-border)" }} />
                </div>
                <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>
                  <MessageCircle className="h-4 w-4" /> Envoyer via WhatsApp
                </button>
              </form>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); window.open(buildWhatsAppUrl(buildContactMessage(m)), "_blank"); }}
                className="mt-6 grid gap-4"
              >
                <Field label="Nom" value={m.name} onChange={(v) => setM({ ...m, name: v })} required />
                <Field label="Téléphone" value={m.phone} onChange={(v) => setM({ ...m, phone: v })} required />
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Message</label>
                  <textarea rows={5} required value={m.message} onChange={(e) => setM({ ...m, message: e.target.value })} className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]" style={{ borderColor: "var(--color-border)" }} />
                </div>
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>
                  <MessageCircle className="h-4 w-4" /> Envoyer via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>{label}</label>
      <input
        type={type} required={required} value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
        style={{ borderColor: "var(--color-border)" }}
      />
    </div>
  );
}
