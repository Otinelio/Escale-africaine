import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Leaf, Menu as MenuIcon, X, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/boutique", label: "Boutique" },
  { to: "/traiteur", label: "Traiteur" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 60], ["rgba(245, 241, 232, 0.85)", "rgba(245, 241, 232, 0.98)"]);
  const shadow = useTransform(scrollY, [0, 60], ["0 1px 2px rgba(0,0,0,0.03)", "0 6px 24px rgba(44,32,22,0.08)"]);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { count, setOpen: setCart } = useCart();
  const isHomeAtTop = path === "/";

  useEffect(() => setOpen(false), [path]);

  return (
    <motion.header
      style={{ backgroundColor: bg, boxShadow: shadow }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/20 backdrop-blur-md transition-colors"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <Leaf className="h-6 w-6" style={{ color: "var(--color-primary)" }} />
          <span className="font-display text-xl font-semibold tracking-tight" style={{ color: "var(--color-primary-dark)" }}>
            L'Escale Africaine
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-display text-sm uppercase tracking-wider transition-colors"
              style={{ color: "var(--color-primary-dark)" }}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ style: { color: "var(--color-terracotta)", textDecoration: "underline", textUnderlineOffset: "6px" } }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCart(true)}
            className="relative rounded-full p-2 transition-colors hover:bg-[color:var(--color-beige)]"
            aria-label="Panier"
          >
            <ShoppingCart className="h-5 w-5" style={{ color: "var(--color-primary-dark)" }} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-semibold text-white" style={{ background: "var(--color-terracotta)" }}>
                {count}
              </span>
            )}
          </button>
          <Link
            to="/reserve"
            className="hidden rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.03] sm:inline-flex"
            style={{ background: "var(--color-primary)" }}
          >
            Réserver une table
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t backdrop-blur-md lg:hidden"
            style={{ background: "rgba(245,241,232,0.98)", borderColor: "var(--color-border)" }}
          >
            <div className="space-y-1 px-4 py-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="block rounded-lg px-4 py-3 font-display text-base uppercase tracking-wider"
                  style={{ color: "var(--color-primary-dark)" }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/reserve"
                className="mt-2 block rounded-full px-5 py-3 text-center text-sm font-semibold text-white"
                style={{ background: "var(--color-primary)" }}
              >
                Réserver une table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* prevent unused warning when no scroll */}
      <span hidden>{isHomeAtTop ? "" : ""}</span>
    </motion.header>
  );
}
