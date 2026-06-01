import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView } from "framer-motion";
import { Leaf, Heart, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/_public/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire — L'Escale Africaine" },
      { name: "description", content: "L'histoire de L'Escale Africaine, restaurant et épicerie fine à Lomé." },
      { property: "og:title", content: "Notre Histoire — L'Escale Africaine" },
      { property: "og:description", content: "Une escale de saveurs, de bien-être et de tradition africaine revisitée." },
    ],
  }),
  component: AboutPage,
});

function Counter({ to, suffix = "", duration = 1500 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to, duration]);
  const display = Number.isInteger(to) ? Math.round(val) : val.toFixed(1);
  return <span ref={ref}>{display}{suffix}</span>;
}

function AboutPage() {
  return (
    <div>
      <section className="grid min-h-[90vh] grid-cols-1 pt-16 md:grid-cols-2">
        <div className="flex items-center justify-center px-8 py-20 sm:px-12 md:py-32" style={{ background: "var(--color-primary-dark)" }}>
          <div className="max-w-xl">
            <p className="font-accent italic" style={{ color: "var(--color-beige)" }}>Depuis 2022</p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl" style={{ color: "var(--color-cream)" }}>Notre Histoire</h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: "var(--color-beige)" }}>
              <p>
                Née à Lomé, L'Escale Africaine est bien plus qu'un restaurant. C'est une escale — un moment de pause, de saveurs, de bien-être.
              </p>
              <p>
                Nous avons choisi de revisiter la cuisine africaine authentique en éliminant les raccourcis chimiques et en revenant aux bases : des produits vrais, des cuissons lentes, des saveurs honnêtes.
              </p>
            </div>
          </div>
        </div>
        <div className="relative min-h-[400px]">
          <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=80" alt="Cuisine L'Escale" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-display text-4xl" style={{ color: "var(--color-primary-dark)" }}>Nos valeurs</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { Icon: Leaf, t: "Sain & Naturel", d: "Pas de cube chimique, peu de friture, produits de qualité." },
              { Icon: Heart, t: "Familial & Chaleureux", d: "Une ambiance cosy, comme à la maison." },
              { Icon: MapPin, t: "100% Local", d: "Nous soutenons les producteurs togolais et la filière courte." },
            ].map((v, i) => (
              <motion.div
                key={v.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--color-beige)" }}>
                  <v.Icon className="h-6 w-6" style={{ color: "var(--color-primary-dark)" }} />
                </div>
                <h3 className="mt-4 font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>{v.t}</h3>
                <p className="mt-2 text-sm" style={{ color: "var(--color-text-muted)" }}>{v.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--color-primary-dark)" }}>
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-10 text-center md:grid-cols-3">
            {[
              { n: 3, s: "+", l: "Années d'expérience" },
              { n: 500, s: "+", l: "Repas servis par semaine" },
              { n: 4.9, s: " / 5", l: "Note de satisfaction" },
            ].map((stat) => (
              <div key={stat.l}>
                <div className="font-display text-6xl sm:text-7xl" style={{ color: "var(--color-cream)" }}>
                  <Counter to={stat.n} suffix={stat.s} />
                </div>
                <div className="mt-2 text-sm uppercase tracking-widest" style={{ color: "var(--color-beige)" }}>{stat.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--color-cream)" }}>
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center font-display text-4xl" style={{ color: "var(--color-primary-dark)" }}>Notre Chef</h2>
          <div className="mt-12 grid items-center gap-10 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:grid-cols-[1fr_2fr] md:p-10">
            <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80" alt="Chef" className="aspect-square w-full rounded-2xl object-cover" />
            <div>
              <p className="font-accent italic" style={{ color: "var(--color-terracotta)" }}>Fondatrice & Cheffe</p>
              <h3 className="mt-2 font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Adjoa K.</h3>
              <p className="mt-4 leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                Passionnée par les saveurs de l'Afrique de l'Ouest depuis l'enfance, Adjoa a fondé L'Escale après plus de dix ans en cuisine entre Lomé, Dakar et Paris. Sa philosophie : honorer les recettes de nos grand-mères en les rendant plus légères, sans rien perdre de leur âme.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
