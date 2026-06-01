import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { MenuItem, DishLabel } from "@/data/menuData";
import { useCart } from "@/context/CartContext";

const labelStyles: Record<DishLabel, { bg: string; fg: string }> = {
  "Populaire": { bg: "#8A5A44", fg: "#fff" },
  "Best Seller": { bg: "#415A3B", fg: "#fff" },
  "Clean Eat": { bg: "#5F8B62", fg: "#fff" },
  "Healthy": { bg: "#5F8B62", fg: "#fff" },
  "Végétarien": { bg: "#E9DFC9", fg: "#415A3B" },
  "Sans gluten": { bg: "#E9DFC9", fg: "#415A3B" },
};

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

export function DishCard({ item, onAdd }: { item: MenuItem; onAdd?: () => void }) {
  const { add, setOpen } = useCart();
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur" style={{ background: "rgba(245,241,232,0.9)", color: "var(--color-primary-dark)" }}>
          {item.category === "Menus du jour" ? "Formule" : item.category.slice(0, -1)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-display text-xl leading-tight" style={{ color: "var(--color-primary-dark)" }}>{item.name}</h3>
          <p className="mt-1 text-sm leading-snug" style={{ color: "var(--color-text-muted)" }}>{item.description}</p>
        </div>
        {item.labels.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.labels.map((l) => {
              const s = labelStyles[l];
              return (
                <span key={l} className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider" style={{ background: s.bg, color: s.fg }}>
                  {l}
                </span>
              );
            })}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between">
          <span className="font-display text-xl font-semibold" style={{ color: "var(--color-primary-dark)" }}>{fmt(item.price)}</span>
          <button
            onClick={() => {
              add({ id: item.id, name: item.name, price: item.price, image: item.image, source: "menu" });
              setOpen(true);
              onAdd?.();
            }}
            className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105"
            style={{ background: "var(--color-primary)" }}
          >
            <Plus className="h-3.5 w-3.5" /> Ajouter
          </button>
        </div>
      </div>
    </motion.article>
  );
}
