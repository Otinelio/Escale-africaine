import { motion } from "framer-motion";
import type { OrderStatus, StoredOrder } from "@/lib/storage";

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

const STATUS_COLORS: Record<OrderStatus, string> = {
  "En attente": "#F59E0B",
  "Confirmée": "#3B82F6",
  "En préparation": "#8B5CF6",
  "Prête": "#10B981",
  "Servie": "#6B7280",
};

const NEXT: Record<OrderStatus, OrderStatus | null> = {
  "En attente": "Confirmée",
  "Confirmée": "En préparation",
  "En préparation": "Prête",
  "Prête": "Servie",
  "Servie": null,
};

const NEXT_LABEL: Record<OrderStatus, string> = {
  "En attente": "Confirmer",
  "Confirmée": "Marquer en préparation",
  "En préparation": "Marquer Prête",
  "Prête": "Marquer Servie",
  "Servie": "",
};

function timeAgo(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return `il y a ${Math.floor(diff)} s`;
  if (diff < 3600) return `il y a ${Math.floor(diff / 60)} min`;
  return `il y a ${Math.floor(diff / 3600)} h`;
}

export function OrderCard({ order, onAdvance }: { order: StoredOrder; onAdvance: (s: OrderStatus) => void }) {
  const next = NEXT[order.status];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-display text-3xl font-semibold" style={{ color: "var(--color-primary-dark)" }}>Table {order.table}</div>
          <div className="text-xs" style={{ color: "var(--color-text-muted)" }}>{timeAgo(order.timestamp)}</div>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-[color:var(--color-cream)] px-3 py-1 text-xs font-semibold">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: STATUS_COLORS[order.status] }} />
          {order.status}
        </span>
      </div>

      <ul className="mt-4 space-y-1 text-sm">
        {order.items.map((it, i) => (
          <li key={i} className="flex justify-between">
            <span>
              <span className="font-semibold">{it.qty}×</span> {it.name}
              {it.variant && <span className="italic opacity-70"> ({it.variant})</span>}
            </span>
            <span style={{ color: "var(--color-text-muted)" }}>{fmt(it.qty * it.price)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: "var(--color-border)" }}>
        <span className="font-display text-lg font-semibold" style={{ color: "var(--color-primary-dark)" }}>{fmt(order.total)}</span>
        {next && (
          <button
            onClick={() => onAdvance(next)}
            className="rounded-full px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105"
            style={{ background: "var(--color-primary)" }}
          >
            {NEXT_LABEL[order.status]}
          </button>
        )}
      </div>
    </motion.div>
  );
}
