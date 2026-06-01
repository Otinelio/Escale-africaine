import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Leaf, Plus, Minus, Trash2, CheckCircle, Clock } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { MENU_CATEGORIES, type MenuItem } from "@/data/menuData";
import { addOrder, getOrderById, uid, type OrderStatus, type StoredOrder } from "@/lib/storage";

export const Route = createFileRoute("/table/$tableNumber")({
  component: TablePage,
});

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

type Line = { item: MenuItem; qty: number };

function TablePage() {
  const { tableNumber } = Route.useParams();
  const { menu } = useAdmin();
  const [cat, setCat] = useState<(typeof MENU_CATEGORIES)[number]>("Tout");
  const [lines, setLines] = useState<Record<string, number>>({});
  const [orderId, setOrderId] = useState<string | null>(null);
  const [status, setStatus] = useState<OrderStatus | null>(null);

  const filtered = useMemo(
    () => menu.filter((m) => m.available && (cat === "Tout" || m.category === cat)),
    [menu, cat]
  );

  const items: Line[] = Object.entries(lines)
    .map(([id, qty]) => ({ item: menu.find((m) => m.id === id)!, qty }))
    .filter((l) => l.item);
  const total = items.reduce((n, l) => n + l.item.price * l.qty, 0);

  function inc(id: string, d: number) {
    setLines((prev) => {
      const next = { ...prev, [id]: Math.max(0, (prev[id] ?? 0) + d) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }

  function send() {
    if (items.length === 0) return;
    const order: StoredOrder = {
      id: uid(),
      table: tableNumber,
      items: items.map((l) => ({ id: l.item.id, name: l.item.name, qty: l.qty, price: l.item.price })),
      total,
      status: "En attente",
      timestamp: new Date().toISOString(),
    };
    addOrder(order);
    setOrderId(order.id);
    setStatus(order.status);
    setLines({});
  }

  useEffect(() => {
    if (!orderId) return;
    const tick = () => {
      const o = getOrderById(orderId);
      if (o) setStatus(o.status);
    };
    tick();
    const i = setInterval(tick, 5000);
    return () => clearInterval(i);
  }, [orderId]);

  if (orderId) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6" style={{ background: "var(--color-cream)" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5">
          <CheckCircle className="mx-auto h-14 w-14" style={{ color: "var(--color-primary)" }} />
          <h1 className="mt-4 font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Commande envoyée !</h1>
          <p className="mt-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
            La réception vous confirmera dans quelques instants.
          </p>
          <div className="mt-6 rounded-2xl p-5" style={{ background: "var(--color-cream)" }}>
            <Clock className="mx-auto h-5 w-5" style={{ color: "var(--color-primary)" }} />
            <div className="mt-2 text-xs uppercase tracking-widest" style={{ color: "var(--color-text-muted)" }}>Statut</div>
            <div className="mt-1 font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>{status}</div>
          </div>
          <button
            onClick={() => { setOrderId(null); setStatus(null); }}
            className="mt-6 rounded-full px-6 py-3 text-sm font-semibold text-white"
            style={{ background: "var(--color-primary)" }}
          >
            Nouvelle commande
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32" style={{ background: "var(--color-cream)" }}>
      <header className="sticky top-0 z-30 border-b backdrop-blur" style={{ background: "rgba(245,241,232,0.95)", borderColor: "var(--color-border)" }}>
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="h-5 w-5" style={{ color: "var(--color-primary)" }} />
            <span className="font-display text-sm font-semibold" style={{ color: "var(--color-primary-dark)" }}>L'Escale Africaine</span>
          </Link>
          <div className="rounded-full px-4 py-1.5 text-sm font-semibold" style={{ background: "var(--color-primary)", color: "#fff" }}>
            Table {tableNumber}
          </div>
        </div>
        <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
          {MENU_CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} className="whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium" style={cat === c ? { background: "var(--color-primary-dark)", borderColor: "var(--color-primary-dark)", color: "#fff" } : { color: "var(--color-primary-dark)", borderColor: "var(--color-primary-dark)" }}>{c}</button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-3 px-4 py-6">
        {filtered.map((m) => {
          const qty = lines[m.id] ?? 0;
          return (
            <div key={m.id} className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
              <img src={m.image} alt={m.name} className="h-20 w-20 flex-shrink-0 rounded-xl object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col">
                <h3 className="font-display text-base font-semibold leading-tight" style={{ color: "var(--color-primary-dark)" }}>{m.name}</h3>
                <p className="line-clamp-1 text-xs" style={{ color: "var(--color-text-muted)" }}>{m.description}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-sm font-semibold" style={{ color: "var(--color-primary-dark)" }}>{fmt(m.price)}</span>
                  {qty === 0 ? (
                    <button onClick={() => inc(m.id, 1)} className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-white" style={{ background: "var(--color-primary)" }}>
                      <Plus className="h-3 w-3" /> Ajouter
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-full border px-2 py-1" style={{ borderColor: "var(--color-border)" }}>
                      <button onClick={() => inc(m.id, -1)}><Minus className="h-3 w-3" /></button>
                      <span className="min-w-5 text-center text-sm font-semibold">{qty}</span>
                      <button onClick={() => inc(m.id, 1)}><Plus className="h-3 w-3" /></button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {items.length > 0 && (
        <motion.div initial={{ y: 100 }} animate={{ y: 0 }} className="fixed inset-x-0 bottom-0 z-40 border-t bg-white p-4 shadow-2xl" style={{ borderColor: "var(--color-border)" }}>
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
            <div>
              <div className="text-xs" style={{ color: "var(--color-text-muted)" }}>{items.reduce((n, l) => n + l.qty, 0)} article(s)</div>
              <div className="font-display text-xl font-semibold" style={{ color: "var(--color-primary-dark)" }}>{fmt(total)}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setLines({})} className="rounded-full p-3" style={{ background: "var(--color-cream)" }} aria-label="Vider"><Trash2 className="h-4 w-4" /></button>
              <button onClick={send} className="rounded-full px-6 py-3 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>Envoyer ma commande</button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
