import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { LayoutDashboard, UtensilsCrossed, ShoppingBag, ClipboardList, BarChart3, Settings as SettingsIcon, Download, Trash2, Plus, Pencil } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { PINLogin } from "@/components/PINLogin";
import { useAdmin } from "@/context/AdminContext";
import { useOrders } from "@/context/OrderContext";
import type { MenuItem } from "@/data/menuData";
import type { BoutiqueProduct } from "@/data/boutiqueData";

export const Route = createFileRoute("/admin")({ component: AdminPage });

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

type Tab = "dash" | "menu" | "boutique" | "orders" | "analytics" | "settings";

function AdminPage() {
  const { settings } = useAdmin();
  const [auth, setAuth] = useState(false);
  if (!auth) return <PINLogin expected={settings.adminPin} title="Administration" onSuccess={() => setAuth(true)} />;
  return <Dashboard />;
}

function Dashboard() {
  const [tab, setTab] = useState<Tab>("dash");
  const nav: { k: Tab; label: string; Icon: typeof LayoutDashboard }[] = [
    { k: "dash", label: "Tableau de bord", Icon: LayoutDashboard },
    { k: "menu", label: "Gestion Menu", Icon: UtensilsCrossed },
    { k: "boutique", label: "Gestion Boutique", Icon: ShoppingBag },
    { k: "orders", label: "Historique", Icon: ClipboardList },
    { k: "analytics", label: "Analytiques", Icon: BarChart3 },
    { k: "settings", label: "Paramètres", Icon: SettingsIcon },
  ];

  return (
    <div className="flex min-h-screen" style={{ background: "var(--color-cream)" }}>
      <aside className="hidden w-64 flex-shrink-0 flex-col p-6 md:flex" style={{ background: "var(--color-sidebar)", color: "var(--color-sidebar-foreground)" }}>
        <div className="mb-8">
          <div className="font-display text-2xl">L'Escale</div>
          <div className="text-xs opacity-70">Administration</div>
        </div>
        <nav className="space-y-1">
          {nav.map((n) => (
            <button key={n.k} onClick={() => setTab(n.k)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors" style={tab === n.k ? { background: "var(--color-sidebar-accent)" } : {}}>
              <n.Icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-1 overflow-x-hidden">
        <header className="border-b bg-white/80 px-6 py-4 md:hidden" style={{ borderColor: "var(--color-border)" }}>
          <select value={tab} onChange={(e) => setTab(e.target.value as Tab)} className="w-full rounded-xl border bg-white px-3 py-2" style={{ borderColor: "var(--color-border)" }}>
            {nav.map((n) => <option key={n.k} value={n.k}>{n.label}</option>)}
          </select>
        </header>
        <main className="px-6 py-8">
          {tab === "dash" && <DashView />}
          {tab === "menu" && <MenuView />}
          {tab === "boutique" && <BoutiqueView />}
          {tab === "orders" && <OrdersView />}
          {tab === "analytics" && <AnalyticsView />}
          {tab === "settings" && <SettingsView />}
        </main>
      </div>
    </div>
  );
}

function DashView() {
  const { orders } = useOrders();
  const { menu, boutique } = useAdmin();
  const today = new Date().toDateString();
  const todayOrders = orders.filter((o) => new Date(o.timestamp).toDateString() === today);
  const stats = [
    { l: "Commandes aujourd'hui", v: String(todayOrders.length) },
    { l: "Revenus aujourd'hui", v: fmt(todayOrders.reduce((n, o) => n + o.total, 0)) },
    { l: "Produits en rupture", v: String(boutique.filter((b) => !b.inStock).length) },
    { l: "Note moyenne", v: "4.9 / 5" },
  ];

  return (
    <div>
      <h2 className="font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Tableau de bord</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="text-xs uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>{s.l}</div>
            <div className="mt-2 font-display text-3xl font-semibold" style={{ color: "var(--color-primary-dark)" }}>{s.v}</div>
          </div>
        ))}
      </div>
      <h3 className="mt-8 font-display text-xl" style={{ color: "var(--color-primary-dark)" }}>10 dernières commandes</h3>
      <div className="mt-3 overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead style={{ background: "var(--color-beige)" }}>
            <tr><th className="px-4 py-2 text-left">Date</th><th className="px-4 py-2 text-left">Table</th><th className="px-4 py-2 text-left">Statut</th><th className="px-4 py-2 text-right">Total</th></tr>
          </thead>
          <tbody>
            {orders.slice(0, 10).map((o) => (
              <tr key={o.id} className="border-t" style={{ borderColor: "var(--color-border)" }}>
                <td className="px-4 py-2">{new Date(o.timestamp).toLocaleString("fr-FR")}</td>
                <td className="px-4 py-2">{o.table}</td>
                <td className="px-4 py-2">{o.status}</td>
                <td className="px-4 py-2 text-right">{fmt(o.total)}</td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={4} className="px-4 py-6 text-center" style={{ color: "var(--color-text-muted)" }}>Aucune commande</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-xs" style={{ color: "var(--color-text-muted)" }}>{menu.length} plats · {boutique.length} produits boutique</div>
    </div>
  );
}

function MenuView() {
  const { menu, setMenu } = useAdmin();
  const [edit, setEdit] = useState<MenuItem | null>(null);
  const [creating, setCreating] = useState(false);

  function save(item: MenuItem) {
    const exists = menu.find((m) => m.id === item.id);
    setMenu(exists ? menu.map((m) => (m.id === item.id ? item : m)) : [...menu, item]);
    setEdit(null); setCreating(false);
  }
  function del(id: string) { if (confirm("Supprimer ce plat ?")) setMenu(menu.filter((m) => m.id !== id)); }
  function toggleAvail(id: string) { setMenu(menu.map((m) => (m.id === id ? { ...m, available: !m.available } : m))); }
  function toggleDOTD(id: string) {
    const dotdCount = menu.filter((m) => m.dishOfTheDay).length;
    setMenu(menu.map((m) => {
      if (m.id === id) {
        if (!m.dishOfTheDay && dotdCount >= 2) return m;
        return { ...m, dishOfTheDay: !m.dishOfTheDay };
      }
      return m;
    }));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Gestion Menu</h2>
        <button onClick={() => { setCreating(true); setEdit({ id: `n${Date.now()}`, name: "", description: "", price: 0, category: "Plats", labels: [], image: "", available: true }); }} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>
          <Plus className="h-4 w-4" /> Ajouter
        </button>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[700px] text-sm">
          <thead style={{ background: "var(--color-beige)" }}>
            <tr><th className="px-4 py-2 text-left">Nom</th><th className="px-4 py-2 text-left">Catégorie</th><th className="px-4 py-2 text-right">Prix</th><th className="px-4 py-2 text-center">Dispo</th><th className="px-4 py-2 text-center">Plat du jour</th><th className="px-4 py-2 text-right">Actions</th></tr>
          </thead>
          <tbody>
            {menu.map((m) => (
              <tr key={m.id} className="border-t" style={{ borderColor: "var(--color-border)" }}>
                <td className="px-4 py-2 font-semibold">{m.name}</td>
                <td className="px-4 py-2">{m.category}</td>
                <td className="px-4 py-2 text-right">{fmt(m.price)}</td>
                <td className="px-4 py-2 text-center"><input type="checkbox" checked={m.available} onChange={() => toggleAvail(m.id)} /></td>
                <td className="px-4 py-2 text-center"><input type="checkbox" checked={!!m.dishOfTheDay} onChange={() => toggleDOTD(m.id)} /></td>
                <td className="px-4 py-2 text-right">
                  <button onClick={() => setEdit(m)} className="mr-2"><Pencil className="inline h-4 w-4" /></button>
                  <button onClick={() => del(m.id)}><Trash2 className="inline h-4 w-4 text-red-600" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {edit && <MenuEditModal item={edit} isNew={creating} onSave={save} onClose={() => { setEdit(null); setCreating(false); }} />}
    </div>
  );
}

function MenuEditModal({ item, onSave, onClose }: { item: MenuItem; isNew: boolean; onSave: (i: MenuItem) => void; onClose: () => void }) {
  const [v, setV] = useState(item);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-display text-xl" style={{ color: "var(--color-primary-dark)" }}>Éditer plat</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input className="rounded-xl border px-3 py-2 sm:col-span-2" placeholder="Nom" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} style={{ borderColor: "var(--color-border)" }} />
          <textarea className="rounded-xl border px-3 py-2 sm:col-span-2" placeholder="Description" rows={2} value={v.description} onChange={(e) => setV({ ...v, description: e.target.value })} style={{ borderColor: "var(--color-border)" }} />
          <input className="rounded-xl border px-3 py-2" type="number" placeholder="Prix" value={v.price} onChange={(e) => setV({ ...v, price: Number(e.target.value) })} style={{ borderColor: "var(--color-border)" }} />
          <select className="rounded-xl border px-3 py-2" value={v.category} onChange={(e) => setV({ ...v, category: e.target.value as MenuItem["category"] })} style={{ borderColor: "var(--color-border)" }}>
            {["Entrées", "Plats", "Accompagnements", "Desserts", "Boissons", "Menus du jour"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <input className="rounded-xl border px-3 py-2 sm:col-span-2" placeholder="URL image" value={v.image} onChange={(e) => setV({ ...v, image: e.target.value })} style={{ borderColor: "var(--color-border)" }} />
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-full border px-4 py-2 text-sm" style={{ borderColor: "var(--color-border)" }}>Annuler</button>
          <button onClick={() => onSave(v)} className="rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

function BoutiqueView() {
  const { boutique, setBoutique } = useAdmin();
  function toggle(id: string) { setBoutique(boutique.map((b) => (b.id === id ? { ...b, inStock: !b.inStock } : b))); }
  function del(id: string) { if (confirm("Supprimer ?")) setBoutique(boutique.filter((b) => b.id !== id)); }
  return (
    <div>
      <h2 className="font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Gestion Boutique</h2>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[700px] text-sm">
          <thead style={{ background: "var(--color-beige)" }}>
            <tr><th className="px-4 py-2 text-left">Nom</th><th className="px-4 py-2 text-left">Catégorie</th><th className="px-4 py-2 text-left">Origine</th><th className="px-4 py-2 text-center">En stock</th><th className="px-4 py-2 text-right">Actions</th></tr>
          </thead>
          <tbody>
            {boutique.map((b: BoutiqueProduct) => (
              <tr key={b.id} className="border-t" style={{ borderColor: "var(--color-border)" }}>
                <td className="px-4 py-2 font-semibold">{b.name}</td>
                <td className="px-4 py-2">{b.category}</td>
                <td className="px-4 py-2 italic">{b.origin}</td>
                <td className="px-4 py-2 text-center"><input type="checkbox" checked={b.inStock} onChange={() => toggle(b.id)} /></td>
                <td className="px-4 py-2 text-right"><button onClick={() => del(b.id)}><Trash2 className="inline h-4 w-4 text-red-600" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersView() {
  const { orders } = useOrders();
  function exportCSV() {
    const header = "Date,Table,Items,Total,Status\n";
    const rows = orders.map((o) => `"${new Date(o.timestamp).toLocaleString("fr-FR")}",${o.table},"${o.items.map((i) => `${i.qty}× ${i.name}`).join(" | ")}",${o.total},${o.status}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "commandes.csv"; a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Historique commandes</h2>
        <button onClick={exportCSV} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>
          <Download className="h-4 w-4" /> Exporter CSV
        </button>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[700px] text-sm">
          <thead style={{ background: "var(--color-beige)" }}>
            <tr><th className="px-4 py-2 text-left">Date</th><th className="px-4 py-2 text-left">Table</th><th className="px-4 py-2 text-left">Items</th><th className="px-4 py-2 text-right">Total</th><th className="px-4 py-2">Statut</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t" style={{ borderColor: "var(--color-border)" }}>
                <td className="px-4 py-2">{new Date(o.timestamp).toLocaleString("fr-FR")}</td>
                <td className="px-4 py-2">{o.table}</td>
                <td className="px-4 py-2 text-xs">{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</td>
                <td className="px-4 py-2 text-right">{fmt(o.total)}</td>
                <td className="px-4 py-2">{o.status}</td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center" style={{ color: "var(--color-text-muted)" }}>Aucune commande</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AnalyticsView() {
  const { orders } = useOrders();
  const last7 = useMemo(() => {
    const days: { day: string; orders: number; revenue: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toDateString();
      const dayOrders = orders.filter((o) => new Date(o.timestamp).toDateString() === key);
      days.push({ day: d.toLocaleDateString("fr-FR", { weekday: "short" }), orders: dayOrders.length, revenue: dayOrders.reduce((n, o) => n + o.total, 0) });
    }
    return days;
  }, [orders]);
  const topItems = useMemo(() => {
    const c: Record<string, number> = {};
    orders.forEach((o) => o.items.forEach((i) => { c[i.name] = (c[i.name] ?? 0) + i.qty; }));
    return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, count]) => ({ name, count }));
  }, [orders]);
  return (
    <div className="space-y-8">
      <h2 className="font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Analytiques</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>Commandes (7 jours)</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer><BarChart data={last7}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><Tooltip /><Bar dataKey="orders" fill="#5F8B62" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>Revenus (7 jours)</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer><LineChart data={last7}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><Tooltip /><Line type="monotone" dataKey="revenue" stroke="#8A5A44" strokeWidth={3} /></LineChart></ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
          <h3 className="font-display text-lg" style={{ color: "var(--color-primary-dark)" }}>Top 5 plats</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer><BarChart data={topItems} layout="vertical"><CartesianGrid strokeDasharray="3 3" /><XAxis type="number" /><YAxis type="category" dataKey="name" width={180} /><Tooltip /><Bar dataKey="count" fill="#5F8B62" radius={[0, 8, 8, 0]} /></BarChart></ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsView() {
  const { settings, setSettings } = useAdmin();
  const [s, setS] = useState(settings);
  return (
    <div>
      <h2 className="font-display text-3xl" style={{ color: "var(--color-primary-dark)" }}>Paramètres</h2>
      <form onSubmit={(e) => { e.preventDefault(); setSettings(s); alert("Paramètres enregistrés"); }} className="mt-6 grid max-w-2xl gap-4 rounded-2xl bg-white p-6 shadow-sm">
        {[
          { k: "restaurantName", l: "Nom du restaurant" },
          { k: "address", l: "Adresse" },
          { k: "phone", l: "Téléphone" },
          { k: "whatsapp", l: "WhatsApp (+228...)" },
          { k: "hours", l: "Horaires" },
          { k: "receptionPin", l: "PIN Réception" },
          { k: "adminPin", l: "PIN Admin" },
        ].map((f) => (
          <div key={f.k}>
            <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-muted)" }}>{f.l}</label>
            <input value={(s as Record<string, unknown>)[f.k] as string} onChange={(e) => setS({ ...s, [f.k]: e.target.value })} className="mt-1 w-full rounded-xl border bg-[color:var(--color-cream)] px-3 py-2" style={{ borderColor: "var(--color-border)" }} />
          </div>
        ))}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={s.closedToday} onChange={(e) => setS({ ...s, closedToday: e.target.checked })} />
          Aujourd'hui fermé
        </label>
        <button type="submit" className="rounded-full px-5 py-2.5 text-sm font-semibold text-white" style={{ background: "var(--color-primary)" }}>Enregistrer</button>
      </form>
    </div>
  );
}
