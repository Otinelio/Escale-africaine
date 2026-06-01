import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Users, Star, Truck, MessageCircle, FileText, ChefHat, CheckCircle } from "lucide-react";
import { useState } from "react";
import { buildDevisMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/_public/traiteur")({
  head: () => ({
    meta: [
      { title: "Service Traiteur — L'Escale Africaine" },
      { name: "description", content: "Traiteur africain à Lomé : mariages, séminaires, baptêmes, livraisons de repas." },
      { property: "og:title", content: "Service Traiteur — L'Escale Africaine" },
      { property: "og:description", content: "Des menus sains et savoureux pour vos événements." },
    ],
  }),
  component: TraiteurPage,
});

const services = [
  { Icon: Calendar, t: "Mariages & Réceptions", d: "Menus complets, service à table, décoration culinaire." },
  { Icon: Users, t: "Séminaires & Événements d'entreprise", d: "Buffets sains, pauses déjeuner, formules groupes." },
  { Icon: Star, t: "Baptêmes & Anniversaires", d: "Menus familiaux, atmosphère conviviale et chaleureuse." },
  { Icon: Truck, t: "Livraison de repas (batch cooking)", d: "Gamelles hebdomadaires, repas préparés à emporter." },
];

const steps = [
  { Icon: MessageCircle, t: "Contactez-nous", d: "Via WhatsApp ou le formulaire" },
  { Icon: FileText, t: "Devis personnalisé", d: "Sous 24h, selon votre budget" },
  { Icon: ChefHat, t: "Préparation", d: "Notre équipe cuisine pour votre événement" },
  { Icon: CheckCircle, t: "Livraison & Service", d: "À votre lieu, à l'heure convenue" },
];

function TraiteurPage() {
  const [form, setForm] = useState({ name: "", phone: "", type: "Mariage", people: "", date: "", budget: "", message: "" });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const msg = buildDevisMessage(form);
    window.open(buildWhatsAppUrl(msg), "_blank");
  }

  return (
    <div>
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-16">
        <img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(65,90,59,0.6)" }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 px-6 text-center text-white">
          <p className="font-accent italic" style={{ color: "var(--color-beige)" }}>Pour vos plus beaux moments</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl">Service Traiteur</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg" style={{ color: "var(--color-beige)" }}>
            Des menus sains et savoureux pour vos événements à Lomé et alentours.
          </p>
        </motion.div>
      </section>

      <section className="py-24" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-display text-4xl" style={{ color: "var(--color-primary-dark)" }}>Nos prestations</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
                style={{ borderTop: "3px solid var(--color-terracotta)" }}
              >
                <s.Icon className="h-7 w-7" style={{ color: "var(--color-primary-dark)" }} />
                <h3 className="mt-4 font-display text-xl" style={{ color: "var(--color-primary-dark)" }}>{s.t}</h3>
                <p className="mt-1.5 text-sm" style={{ color: "var(--color-text-muted)" }}>{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--color-beige)" }}>
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-display text-4xl" style={{ color: "var(--color-primary-dark)" }}>Comment ça marche</h2>
          <div className="relative mt-14 grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-white" style={{ background: "var(--color-primary)" }}>
                  <s.Icon className="h-7 w-7" />
                </div>
                <div className="mt-2 font-accent text-xs uppercase tracking-widest" style={{ color: "var(--color-terracotta)" }}>Étape {i + 1}</div>
                <h3 className="mt-2 font-display text-xl" style={{ color: "var(--color-primary-dark)" }}>{s.t}</h3>
                <p className="mt-1 text-sm" style={{ color: "var(--color-text-muted)" }}>{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-display text-4xl" style={{ color: "var(--color-primary-dark)" }}>Demander un devis</h2>
          <p className="mt-2 text-center" style={{ color: "var(--color-text-muted)" }}>
            Remplissez le formulaire — vous recevrez une réponse sous 24h.
          </p>
          <form onSubmit={submit} className="mt-10 grid gap-4 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 sm:grid-cols-2">
            {[
              { k: "name", label: "Nom & Prénom", required: true },
              { k: "phone", label: "Téléphone", required: true },
            ].map((f) => (
              <div key={f.k}>
                <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>{f.label}</label>
                <input
                  required={f.required}
                  value={form[f.k as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                  className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
                  style={{ borderColor: "var(--color-border)" }}
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Type d'événement</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
                style={{ borderColor: "var(--color-border)" }}
              >
                {["Mariage", "Baptême", "Anniversaire", "Séminaire", "Livraison de repas", "Autre"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Nombre de personnes</label>
              <input
                required value={form.people} type="number" min={1}
                onChange={(e) => setForm({ ...form, people: e.target.value })}
                className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
                style={{ borderColor: "var(--color-border)" }}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Date souhaitée</label>
              <input
                required value={form.date} type="date"
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
                style={{ borderColor: "var(--color-border)" }}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Budget estimé (optionnel)</label>
              <input
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="ex. 200 000 FCFA"
                className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
                style={{ borderColor: "var(--color-border)" }}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>Message / besoins spéciaux</label>
              <textarea
                value={form.message} rows={4}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-4 py-3 outline-none focus:border-[color:var(--color-primary)]"
                style={{ borderColor: "var(--color-border)" }}
              />
            </div>
            <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]" style={{ background: "var(--color-primary)" }}>
              <MessageCircle className="h-4 w-4" /> Envoyer la demande via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--color-beige)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-display text-4xl" style={{ color: "var(--color-primary-dark)" }}>Nos événements</h2>
          <div className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4">
            {[
              "photo-1555244162-803834f70033",
              "photo-1414235077428-338989a2e8c0",
              "photo-1535473895227-bdecb20fb157",
              "photo-1467003909585-2f8a72700288",
              "photo-1606787366850-de6330128bfc",
              "photo-1543353071-873f17a7a088",
              "photo-1567620905732-2d1ec7ab7445",
              "photo-1559339352-11d035aa65de",
            ].map((id, i) => (
              <div key={id} className="group mb-4 overflow-hidden rounded-2xl">
                <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`} alt="" className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
