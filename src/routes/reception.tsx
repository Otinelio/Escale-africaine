import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, QrCode } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PINLogin } from "@/components/PINLogin";
import { OrderCard } from "@/components/OrderCard";
import { QRGenerator } from "@/components/QRGenerator";
import { useOrders } from "@/context/OrderContext";
import { useAdmin } from "@/context/AdminContext";
import { playChime } from "@/lib/audio";

export const Route = createFileRoute("/reception")({
  component: ReceptionPage,
});

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

function ReceptionPage() {
  const { settings } = useAdmin();
  const [auth, setAuth] = useState(false);
  if (!auth) return <PINLogin expected={settings.receptionPin} title="Réception" onSuccess={() => setAuth(true)} />;
  return <ReceptionDashboard />;
}

function ReceptionDashboard() {
  const { orders, setStatus } = useOrders();
  const [tab, setTab] = useState<"orders" | "qr">("orders");
  const lastCount = useRef(orders.length);
  const initialized = useRef(false);
  const [toast, setToast] = useState<string | null>(null);

  // Today metrics
  const today = new Date().toDateString();
  const todayOrders = orders.filter((o) => new Date(o.timestamp).toDateString() === today);
  const revenue = todayOrders.reduce((n, o) => n + o.total, 0);
  const counts: Record<string, number> = {};
  todayOrders.forEach((o) => o.items.forEach((i) => { counts[i.name] = (counts[i.name] ?? 0) + i.qty; }));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  const pending = orders.filter((o) => o.status !== "Servie");

  useEffect(() => {
    if (!initialized.current) { initialized.current = true; lastCount.current = orders.length; return; }
    if (orders.length > lastCount.current) {
      playChime();
      const newest = orders[0];
      setToast(`Nouvelle commande — Table ${newest.table}`);
      setTimeout(() => setToast(null), 4000);
    }
    lastCount.current = orders.length;
  }, [orders]);

  useEffect(() => {
    const c = pending.filter((o) => o.status === "En attente").length;
    document.title = c > 0 ? `(${c}) Nouvelles commandes — Réception L'Escale` : "Réception — L'Escale";
  }, [pending]);

  return (
    <div className="min-h-screen" style={{ background: "var(--color-cream)" }}>
      <header className="border-b bg-white/80 backdrop-blur" style={{ borderColor: "var(--color-border)" }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <h1 className="font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>Réception</h1>
            <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>L'Escale Africaine</p>
          </div>
          <div className="flex gap-2">
            {(["orders", "qr"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className="rounded-full px-4 py-2 text-sm font-semibold" style={tab === t ? { background: "var(--color-primary)", color: "#fff" } : { background: "var(--color-beige)", color: "var(--color-primary-dark)" }}>
                {t === "orders" ? "Commandes" : "QR Tables"}
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-3 px-6 pb-4">
          {[
            { l: "Commandes aujourd'hui", v: String(todayOrders.length) },
            { l: "Revenus aujourd'hui", v: fmt(revenue) },
            { l: "Plat le + commandé", v: top },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>{s.l}</div>
              <div className="mt-1 font-display text-lg font-semibold" style={{ color: "var(--color-primary-dark)" }}>{s.v}</div>
            </div>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {tab === "orders" ? (
          pending.length === 0 ? (
            <div className="rounded-3xl bg-white p-16 text-center shadow-sm">
              <Bell className="mx-auto h-10 w-10 opacity-30" />
              <p className="mt-3 text-sm" style={{ color: "var(--color-text-muted)" }}>Aucune commande en cours</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence>
                {pending.map((o) => <OrderCard key={o.id} order={o} onAdvance={(s) => setStatus(o.id, s)} />)}
              </AnimatePresence>
            </div>
          )
        ) : (
          <div>
            <div className="mb-4 flex items-center gap-2"><QrCode className="h-5 w-5" /><h2 className="font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>QR Codes Tables</h2></div>
            <QRGenerator />
          </div>
        )}
      </main>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}
            className="fixed right-6 top-6 z-50 rounded-2xl px-5 py-4 text-sm font-semibold text-white shadow-xl"
            style={{ background: "var(--color-primary)" }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
