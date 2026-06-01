import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { Printer } from "lucide-react";

export function QRGenerator() {
  const [count, setCount] = useState(8);
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>
            Nombre de tables
          </label>
          <input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
            className="mt-1 w-32 rounded-xl border-2 bg-white px-3 py-2 outline-none focus:border-[color:var(--color-primary)]"
            style={{ borderColor: "var(--color-border)" }}
          />
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
          style={{ background: "var(--color-primary)" }}
        >
          <Printer className="h-4 w-4" /> Imprimer
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 print:grid-cols-2">
        {Array.from({ length: count }).map((_, i) => {
          const n = i + 1;
          const url = `${origin}/table/${n}`;
          return (
            <div key={n} className="rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-black/5">
              <QRCodeSVG value={url} size={160} fgColor="#415A3B" />
              <div className="mt-3 font-display text-xl font-semibold" style={{ color: "var(--color-primary-dark)" }}>Table {n}</div>
              <div className="text-xs" style={{ color: "var(--color-text-muted)" }}>L'Escale Africaine</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
