import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { DishCard } from "@/components/DishCard";
import { useAdmin } from "@/context/AdminContext";
import { MENU_CATEGORIES } from "@/data/menuData";

export const Route = createFileRoute("/_public/menu")({
  head: () => ({
    meta: [
      { title: "Menu — L'Escale Africaine" },
      { name: "description", content: "Cuisine africaine revisitée, sans compromis sur la santé. Découvrez tous nos plats." },
      { property: "og:title", content: "Notre Menu — L'Escale Africaine" },
      { property: "og:description", content: "Plats authentiques, sains et savoureux à Lomé." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { menu } = useAdmin();
  const [cat, setCat] = useState<(typeof MENU_CATEGORIES)[number]>("Tout");

  const filtered = useMemo(
    () => menu.filter((m) => m.available && (cat === "Tout" || m.category === cat)),
    [menu, cat]
  );

  const dishOfDay = menu.filter((m) => m.dishOfTheDay && m.available);

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[55vh] min-h-[400px] items-center justify-center overflow-hidden pt-16">
        <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(65,90,59,0.65)" }} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-6 text-center text-white"
        >
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl">Notre Menu</h1>
          <p className="mx-auto mt-4 max-w-xl font-display text-lg italic" style={{ color: "var(--color-beige)" }}>
            Cuisine africaine revisitée, sans compromis sur la santé
          </p>
        </motion.div>
      </section>

      {/* Plat du jour banner */}
      {dishOfDay.length > 0 && (
        <div className="border-y" style={{ background: "var(--color-terracotta)", borderColor: "transparent" }}>
          <div className="mx-auto max-w-7xl px-6 py-3 text-center text-sm text-white">
            <span className="font-semibold uppercase tracking-wider">Plat du jour :</span>{" "}
            {dishOfDay.map((d) => d.name).join(" • ")}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="sticky top-16 z-30 border-b backdrop-blur" style={{ background: "rgba(245,241,232,0.92)", borderColor: "var(--color-border)" }}>
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 scrollbar-hide">
          {MENU_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                cat === c ? "text-white" : ""
              }`}
              style={
                cat === c
                  ? { background: "var(--color-primary-dark)", borderColor: "var(--color-primary-dark)" }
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
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
              >
                <DishCard item={item} />
              </motion.div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="py-20 text-center" style={{ color: "var(--color-text-muted)" }}>
              Aucun plat dans cette catégorie.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
