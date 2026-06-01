import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf, ShoppingBag, Utensils, Star, Instagram, MessageCircle } from "lucide-react";
import { useRef } from "react";
import { useAdmin } from "@/context/AdminContext";
import { DishCard } from "@/components/DishCard";
import { ProductCard } from "@/components/ProductCard";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { isOpenNow } from "@/lib/storage";

export const Route = createFileRoute("/_public/")({
  head: () => ({
    meta: [
      { title: "L'Escale Africaine — Restaurant & Épicerie Fine à Lomé" },
      { name: "description", content: "Cuisine africaine saine et authentique, boutique d'épicerie fine et service traiteur à Lomé." },
      { property: "og:title", content: "L'Escale Africaine" },
      { property: "og:description", content: "Manger africain, sain et qualitatif sans sacrifier le goût." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80" },
    ],
  }),
  component: HomePage,
});

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

function HomePage() {
  const { menu, boutique } = useAdmin();
  const featured = menu.filter((m) => m.featured && m.available).slice(0, 6);
  const featuredBoutique = boutique.filter((b) => b.featured && b.inStock).slice(0, 4);
  const open = typeof window !== "undefined" ? isOpenNow() : true;
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div>
      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(65,90,59,0.55) 0%, rgba(44,32,22,0.65) 100%)" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center text-white"
        >
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider" style={{ background: "var(--color-beige)", color: "var(--color-primary-dark)" }}>
            <Leaf className="h-3.5 w-3.5" /> Restaurant & Épicerie Fine
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl">L'Escale Africaine</h1>
          <p className="mx-auto mt-5 max-w-2xl font-display text-lg italic sm:text-xl" style={{ color: "var(--color-beige)" }}>
            Manger africain, sain et qualitatif sans sacrifier le goût.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/menu" className="rounded-full px-7 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105" style={{ background: "var(--color-primary)" }}>
              Voir le Menu
            </Link>
            <Link to="/boutique" className="rounded-full border border-[color:var(--color-beige)] px-7 py-3 text-sm font-semibold transition-colors hover:bg-white/10" style={{ color: "var(--color-beige)" }}>
              Commander en ligne
            </Link>
          </div>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-black/30 px-4 py-2 text-xs backdrop-blur">
            <span className="relative flex h-2 w-2">
              {open && <span className="absolute inset-0 animate-ping rounded-full" style={{ background: "#10B981" }} />}
              <span className="relative h-2 w-2 rounded-full" style={{ background: open ? "#10B981" : "#6B7280" }} />
            </span>
            {open ? "Ouvert maintenant" : "Fermé actuellement"}
          </div>
        </motion.div>
      </section>

      {/* VALUE PILLARS */}
      <section className="noise-texture py-24" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="font-display text-4xl sm:text-5xl" style={{ color: "var(--color-primary-dark)" }}>Pourquoi L'Escale ?</h2>
            <p className="mx-auto mt-3 max-w-xl" style={{ color: "var(--color-text-muted)" }}>
              Une promesse simple : la saveur africaine, plus saine et plus généreuse.
            </p>
          </motion.div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { Icon: Leaf, t: "Cuisine Saine & Naturelle", d: "Sans cube chimique, peu de friture, produits plus naturels." },
              { Icon: ShoppingBag, t: "Épicerie Fine Africaine", d: "Produits sélectionnés, authentiques, de qualité." },
              { Icon: Utensils, t: "Service Traiteur", d: "Événements, réceptions, prestations food sur mesure." },
            ].map((p, i) => (
              <motion.div
                key={p.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5"
                style={{ borderTop: "3px solid var(--color-primary)" }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: "var(--color-beige)" }}>
                  <p.Icon className="h-6 w-6" style={{ color: "var(--color-primary-dark)" }} />
                </div>
                <h3 className="mt-5 font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{p.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED MENU */}
      <section className="py-24" style={{ background: "var(--color-beige)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-accent italic" style={{ color: "var(--color-terracotta)" }}>À découvrir</p>
              <h2 className="font-display text-4xl sm:text-5xl" style={{ color: "var(--color-primary-dark)" }}>Nos Incontournables</h2>
            </div>
            <Link to="/menu" className="text-sm font-semibold underline underline-offset-4" style={{ color: "var(--color-primary-dark)" }}>
              Voir tout le menu →
            </Link>
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <DishCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED BOUTIQUE */}
      <section className="py-24" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="text-center">
            <p className="font-accent italic" style={{ color: "var(--color-terracotta)" }}>Boutique</p>
            <h2 className="font-display text-4xl sm:text-5xl" style={{ color: "var(--color-primary-dark)" }}>Épicerie Fine</h2>
            <p className="mx-auto mt-3 max-w-xl" style={{ color: "var(--color-text-muted)" }}>
              Nos produits sélectionnés, disponibles à emporter ou en livraison.
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredBoutique.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/boutique" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white" style={{ background: "var(--color-primary-dark)" }}>
              Voir la boutique complète
            </Link>
          </div>
        </div>
      </section>

      {/* TRAITEUR TEASER */}
      <section className="relative overflow-hidden py-32">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=2000&q=80" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(65,90,59,0.78)" }} />
        </div>
        <motion.div {...fadeUp} className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <p className="font-accent italic" style={{ color: "var(--color-beige)" }}>Service Traiteur</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Votre événement mérite le meilleur</h2>
          <p className="mt-5 text-lg" style={{ color: "var(--color-beige)" }}>
            Mariages, baptêmes, séminaires — L'Escale Africaine concocte des menus sur mesure, sains et savoureux.
          </p>
          <a
            href={buildWhatsAppUrl("Bonjour, je souhaiterais un devis traiteur.")}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
            style={{ background: "var(--color-primary)" }}
          >
            <MessageCircle className="h-4 w-4" /> Demander un devis
          </a>
        </motion.div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24" style={{ background: "var(--color-beige)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="font-display text-4xl sm:text-5xl" style={{ color: "var(--color-primary-dark)" }}>Ils en parlent</h2>
          </motion.div>
          <motion.div
            drag="x"
            dragConstraints={{ left: -300, right: 0 }}
            className="mt-10 flex cursor-grab gap-6 overflow-x-auto pb-4 active:cursor-grabbing"
          >
            {[
              { name: "Kofi A.", occ: "Déjeuner", text: "Un déjeuner rafraîchissant. La sauce arachide sans cube est bluffante !" },
              { name: "Amélie D.", occ: "Mariage", text: "Leur service traiteur pour notre mariage était parfait, rapide et délicieux." },
              { name: "Ibrahim S.", occ: "Boutique", text: "L'épicerie fine, c'est ma nouvelle adresse. Des produits qu'on ne trouve nulle part." },
            ].map((t) => (
              <div key={t.name} className="min-w-[280px] flex-1 rounded-2xl bg-white p-6 shadow-sm sm:min-w-[340px]">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" style={{ color: "var(--color-terracotta)" }} />
                  ))}
                </div>
                <p className="mt-3 font-display text-lg italic leading-snug" style={{ color: "var(--color-primary-dark)" }}>"{t.text}"</p>
                <div className="mt-4 text-sm font-semibold" style={{ color: "var(--color-primary-dark)" }}>{t.name}</div>
                <div className="text-xs" style={{ color: "var(--color-text-muted)" }}>{t.occ}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="py-24" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="font-display text-3xl sm:text-4xl" style={{ color: "var(--color-primary-dark)" }}>Suivez-nous</h2>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--color-terracotta)" }}>
              <Instagram className="h-4 w-4" /> @lescaleafricaine
            </a>
          </motion.div>
          <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
            {[
              "photo-1546069901-ba9599a7e63c",
              "photo-1565299624946-b28f40a0ae38",
              "photo-1540420773420-3366772f4999",
              "photo-1598103442097-8b74394b95c6",
              "photo-1604908176997-125f25cc6f3d",
              "photo-1546171753-97d7676e4602",
            ].map((id) => (
              <a key={id} href="https://instagram.com" target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden rounded-xl">
                <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                  <Instagram className="h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
