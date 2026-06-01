import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingCart, Trash2, Truck, Store, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { buildBoutiqueMessage, buildOrderMessage, buildWhatsAppUrl, type CartLine } from "@/lib/whatsapp";

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

export function CartDrawer() {
  const { items, open, setOpen, remove, setQty, total, keyOf, clear } = useCart();
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");

  const hasBoutique = items.some((i) => i.source === "boutique");
  const hasMenu = items.some((i) => i.source === "menu");

  function checkout() {
    if (items.length === 0) return;
    const lines: CartLine[] = items.map((i) => ({
      id: i.id,
      name: i.name,
      qty: i.qty,
      price: i.price,
      variant: i.variant,
    }));
    // If boutique-only, use boutique message; otherwise use order message.
    const msg = hasBoutique && !hasMenu
      ? buildBoutiqueMessage({
          lines,
          total,
          mode: mode === "delivery" ? "Livraison" : "À récupérer en boutique",
          address: mode === "delivery" ? address : undefined,
          name: name || undefined,
        })
      : buildOrderMessage({
          lines,
          total,
          mode: mode === "delivery" ? "Livraison" : "À emporter",
          address: mode === "delivery" ? address : undefined,
        });
    window.open(buildWhatsAppUrl(msg), "_blank");
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-[color:var(--color-cream)] shadow-2xl"
          >
            <header className="flex items-center justify-between border-b px-6 py-5" style={{ borderColor: "var(--color-border)" }}>
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" style={{ color: "var(--color-primary-dark)" }} />
                <h2 className="font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>Mon Panier</h2>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Fermer" className="rounded-full p-2 hover:bg-black/5">
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingCart className="h-12 w-12 opacity-30" />
                  <p className="mt-3 text-sm" style={{ color: "var(--color-text-muted)" }}>
                    Votre panier est vide
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((it) => {
                    const k = keyOf(it);
                    return (
                      <li key={k} className="flex gap-3 rounded-xl bg-white/80 p-3">
                        {it.image && (
                          <img src={it.image} alt={it.name} className="h-16 w-16 flex-shrink-0 rounded-lg object-cover" />
                        )}
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-base font-semibold leading-tight" style={{ color: "var(--color-primary-dark)" }}>
                                {it.name}
                              </p>
                              {it.variant && (
                                <p className="text-xs italic" style={{ color: "var(--color-text-muted)" }}>{it.variant}</p>
                              )}
                            </div>
                            <button onClick={() => remove(k)} aria-label="Supprimer">
                              <Trash2 className="h-4 w-4 opacity-60 hover:opacity-100" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center gap-2 rounded-full border px-2 py-1" style={{ borderColor: "var(--color-border)" }}>
                              <button onClick={() => setQty(k, it.qty - 1)} aria-label="Moins"><Minus className="h-3 w-3" /></button>
                              <span className="min-w-6 text-center text-sm font-semibold">{it.qty}</span>
                              <button onClick={() => setQty(k, it.qty + 1)} aria-label="Plus"><Plus className="h-3 w-3" /></button>
                            </div>
                            <span className="text-sm font-semibold" style={{ color: "var(--color-primary-dark)" }}>
                              {fmt(it.qty * it.price)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-4 border-t px-6 py-5" style={{ borderColor: "var(--color-border)" }}>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setMode("delivery")}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-medium transition-all ${
                      mode === "delivery" ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)]/10" : "border-transparent bg-white/60"
                    }`}
                  >
                    <Truck className="h-4 w-4" /> Livraison
                  </button>
                  <button
                    onClick={() => setMode("pickup")}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-medium transition-all ${
                      mode === "pickup" ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)]/10" : "border-transparent bg-white/60"
                    }`}
                  >
                    <Store className="h-4 w-4" /> {hasBoutique && !hasMenu ? "En boutique" : "À emporter"}
                  </button>
                </div>

                {mode === "delivery" && (
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Adresse de livraison (Lomé)"
                    className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--color-primary)]"
                    style={{ borderColor: "var(--color-border)" }}
                  />
                )}
                {hasBoutique && !hasMenu && (
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--color-primary)]"
                    style={{ borderColor: "var(--color-border)" }}
                  />
                )}

                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>Total</span>
                  <span className="font-display text-2xl font-semibold" style={{ color: "var(--color-primary-dark)" }}>{fmt(total)}</span>
                </div>

                <button
                  onClick={checkout}
                  className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                  style={{ background: "var(--color-primary)" }}
                >
                  <MessageCircle className="h-4 w-4" /> Commander via WhatsApp
                </button>
                <button onClick={clear} className="block w-full text-center text-xs underline opacity-60">Vider le panier</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
