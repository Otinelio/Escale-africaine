import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/_public/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — L'Escale Africaine" },
      { name: "description", content: "Photos de notre restaurant, plats, boutique et événements traiteur à Lomé." },
      { property: "og:title", content: "Galerie — L'Escale Africaine" },
      { property: "og:description", content: "Plongez dans l'univers L'Escale Africaine en images." },
    ],
  }),
  component: GalleryPage,
});

type Cat = "Tout" | "Restaurant" | "Plats" | "Boutique" | "Événements";

const PHOTOS: { id: string; cat: Exclude<Cat, "Tout"> }[] = [
  { id: "photo-1517248135467-4c7edcad34c4", cat: "Restaurant" },
  { id: "photo-1414235077428-338989a2e8c0", cat: "Restaurant" },
  { id: "photo-1559339352-11d035aa65de", cat: "Restaurant" },
  { id: "photo-1604908176997-125f25cc6f3d", cat: "Plats" },
  { id: "photo-1565299624946-b28f40a0ae38", cat: "Plats" },
  { id: "photo-1546069901-ba9599a7e63c", cat: "Plats" },
  { id: "photo-1598103442097-8b74394b95c6", cat: "Plats" },
  { id: "photo-1540420773420-3366772f4999", cat: "Plats" },
  { id: "photo-1490645935967-10de6ba17061", cat: "Plats" },
  { id: "photo-1474979266404-7eaacbcd87c5", cat: "Boutique" },
  { id: "photo-1488459716781-31db52582fe9", cat: "Boutique" },
  { id: "photo-1596040033229-a9821ebd058d", cat: "Boutique" },
  { id: "photo-1601001815853-3835274403b3", cat: "Boutique" },
  { id: "photo-1555244162-803834f70033", cat: "Événements" },
  { id: "photo-1467003909585-2f8a72700288", cat: "Événements" },
  { id: "photo-1543353071-873f17a7a088", cat: "Événements" },
  { id: "photo-1606787366850-de6330128bfc", cat: "Événements" },
];

function GalleryPage() {
  const [cat, setCat] = useState<Cat>("Tout");
  const filtered = useMemo(() => (cat === "Tout" ? PHOTOS : PHOTOS.filter((p) => p.cat === cat)), [cat]);
  const [open, setOpen] = useState<number | null>(null);

  const cats: Cat[] = ["Tout", "Restaurant", "Plats", "Boutique", "Événements"];

  return (
    <div className="pt-24" style={{ background: "var(--color-cream)" }}>
      <div className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-center font-display text-5xl sm:text-6xl" style={{ color: "var(--color-primary-dark)" }}>Galerie</h1>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="relative px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors"
              style={{ color: cat === c ? "var(--color-terracotta)" : "var(--color-primary-dark)" }}
            >
              {c}
              {cat === c && (
                <motion.span layoutId="gallery-underline" className="absolute inset-x-2 -bottom-0.5 h-0.5" style={{ background: "var(--color-terracotta)" }} />
              )}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 md:columns-3">
          {filtered.map((p, i) => (
            <motion.button
              key={p.id}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              className="group mb-4 block w-full overflow-hidden rounded-2xl"
            >
              <div className="relative">
                <img src={`https://images.unsplash.com/${p.id}?auto=format&fit=crop&w=800&q=80`} alt="" className="w-full transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 transition-colors group-hover:bg-[color:var(--color-primary)]/20" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          >
            <button onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Fermer"><X className="h-5 w-5" /></button>
            <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + filtered.length) % filtered.length); }} className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><ChevronLeft className="h-5 w-5" /></button>
            <motion.img
              key={filtered[open].id}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              src={`https://images.unsplash.com/${filtered[open].id}?auto=format&fit=crop&w=1600&q=85`}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"
            />
            <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % filtered.length); }} className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><ChevronRight className="h-5 w-5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
