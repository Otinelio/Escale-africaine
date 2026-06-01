import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import type { BoutiqueProduct } from "@/data/boutiqueData";
import { useCart } from "@/context/CartContext";

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

export function ProductCard({ product }: { product: BoutiqueProduct }) {
  const { add, setOpen } = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const variant = product.variants[variantIdx];

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
    >
      <div className="relative aspect-square overflow-hidden bg-[color:var(--color-beige)]">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur" style={{ background: "rgba(245,241,232,0.9)", color: "var(--color-primary-dark)" }}>
          {product.category}
        </span>
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: "#dc2626" }} />
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#dc2626" }}>Rupture de stock</span>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-display text-lg leading-tight" style={{ color: "var(--color-primary-dark)" }}>{product.name}</h3>
          <p className="mt-1 text-xs italic" style={{ color: "var(--color-text-muted)" }}>{product.origin}</p>
          <p className="mt-1.5 text-sm leading-snug" style={{ color: "var(--color-text-muted)" }}>{product.description}</p>
        </div>
        {product.variants.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {product.variants.map((v, i) => (
              <button
                key={v.label}
                onClick={() => setVariantIdx(i)}
                className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                  i === variantIdx
                    ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white"
                    : "border-[color:var(--color-border)] bg-white"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="font-display text-lg font-semibold" style={{ color: "var(--color-primary-dark)" }}>{fmt(variant.price)}</span>
            <span className="ml-1 text-xs" style={{ color: "var(--color-text-muted)" }}>/ {variant.label}</span>
          </div>
          <button
            disabled={!product.inStock}
            onClick={() => {
              add({ id: product.id, name: product.name, price: variant.price, image: product.image, variant: variant.label, source: "boutique" });
              setOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            style={{ background: "var(--color-primary)" }}
          >
            <Plus className="h-3.5 w-3.5" /> Ajouter
          </button>
        </div>
      </div>
    </motion.article>
  );
}
