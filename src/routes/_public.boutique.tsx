import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Truck, Leaf, Shield, Heart, ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { useAdmin } from "@/context/AdminContext";
import { BOUTIQUE_CATEGORIES } from "@/data/boutiqueData";

export const Route = createFileRoute("/_public/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique — L'Escale Africaine" },
      { name: "description", content: "Épicerie fine africaine à Lomé : huiles, épices, farines et coffrets cadeaux." },
      { property: "og:title", content: "Boutique L'Escale" },
      { property: "og:description", content: "Produits africains sélectionnés pour leur qualité et authenticité." },
    ],
  }),
  component: BoutiquePage,
});

const FAQ = [
  { q: "D'où viennent vos produits ?", a: "Nous travaillons en filière courte avec des producteurs togolais et ouest-africains que nous connaissons personnellement." },
  { q: "Sont-ils tous naturels ?", a: "Oui. Aucun colorant, conservateur ou additif chimique. Nous privilégions le séchage naturel et la pression à froid." },
  { q: "Comment se passe la livraison ?", a: "Livraison à domicile à Lomé sous 24h. Gratuite à partir de 10 000 FCFA d'achat." },
  { q: "Puis-je retirer en boutique ?", a: "Oui, retrait gratuit en boutique du lundi au samedi entre 10h et 22h." },
];

function BoutiquePage() {
  const { boutique } = useAdmin();
  const [cat, setCat] = useState<(typeof BOUTIQUE_CATEGORIES)[number]>("Tout");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filtered = useMemo(
    () => boutique.filter((b) => cat === "Tout" || b.category === cat),
    [boutique, cat]
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[55vh] min-h-[400px] items-center justify-center overflow-hidden pt-16">
        <img src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(138,90,68,0.5), rgba(44,32,22,0.65))" }} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10 px-6 text-center text-white">
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl">Boutique L'Escale</h1>
          <p className="mx-auto mt-4 max-w-2xl font-display text-lg italic" style={{ color: "var(--color-beige)" }}>
            Épicerie fine africaine — produits sélectionnés pour leur qualité et authenticité
          </p>
        </motion.div>
      </section>

      {/* Delivery banner */}
      <div className="border-y" style={{ background: "var(--color-primary)", borderColor: "transparent" }}>
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6 py-3 text-center text-sm text-white">
          <Truck className="h-4 w-4" /> Livraison gratuite à Lomé dès 10 000 FCFA d'achat
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-16 z-30 border-b backdrop-blur" style={{ background: "rgba(245,241,232,0.92)", borderColor: "var(--color-border)" }}>
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 scrollbar-hide">
          {BOUTIQUE_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all"
              style={
                cat === c
                  ? { background: "var(--color-primary-dark)", borderColor: "var(--color-primary-dark)", color: "#fff" }
                  : { color: "var(--color-primary-dark)", borderColor: "var(--color-primary-dark)" }
              }
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="py-16" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (i % 9) * 0.05 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality badges */}
      <section className="py-20" style={{ background: "var(--color-beige)" }}>
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { Icon: Leaf, t: "100% Naturel", d: "Sans additifs, sans conservateurs, sans colorants." },
              { Icon: Shield, t: "Qualité Vérifiée", d: "Chaque lot est goûté et validé par notre équipe." },
              { Icon: Heart, t: "Filière Courte", d: "Nous soutenons les producteurs togolais et ouest-africains." },
            ].map((b) => (
              <div key={b.t} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "var(--color-primary)/.15", backgroundColor: "rgba(95,139,98,0.15)" }}>
                  <b.Icon className="h-6 w-6" style={{ color: "var(--color-primary-dark)" }} />
                </div>
                <h3 className="mt-4 font-display text-xl" style={{ color: "var(--color-primary-dark)" }}>{b.t}</h3>
                <p className="mt-1 text-sm" style={{ color: "var(--color-text-muted)" }}>{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-display text-3xl sm:text-4xl" style={{ color: "var(--color-primary-dark)" }}>Pourquoi nos produits ?</h2>
          <div className="mt-10 space-y-3">
            {FAQ.map((f, i) => (
              <div key={f.q} className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>{f.q}</span>
                  <ChevronDown className={`h-5 w-5 flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="border-t px-6 pb-5 pt-3 text-sm" style={{ borderColor: "var(--color-border)", color: "var(--color-text-muted)" }}>
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
