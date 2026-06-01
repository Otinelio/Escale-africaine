export type OrderStatus =
  | "En attente"
  | "Confirmée"
  | "En préparation"
  | "Prête"
  | "Servie";

export type StoredOrder = {
  id: string;
  table: string;
  items: { id: string; name: string; qty: number; price: number; variant?: string }[];
  total: number;
  status: OrderStatus;
  timestamp: string;
};

const KEY = "orders";

export function getOrders(): StoredOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredOrder[]) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: StoredOrder[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(orders));
}

export function addOrder(order: StoredOrder) {
  const all = getOrders();
  all.unshift(order);
  saveOrders(all);
}

export function updateOrderStatus(id: string, status: OrderStatus) {
  const all = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
  saveOrders(all);
}

export function getOrderById(id: string): StoredOrder | undefined {
  return getOrders().find((o) => o.id === id);
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export type Settings = {
  whatsapp: string;
  receptionPin: string;
  adminPin: string;
  address: string;
  phone: string;
  hours: string;
  closedToday: boolean;
  restaurantName: string;
};

const DEFAULT_SETTINGS: Settings = {
  whatsapp: "+228XXXXXXXXXX",
  receptionPin: "9999",
  adminPin: "9999",
  address: "Lomé, Togo",
  phone: "+228 XX XX XX XX",
  hours: "Lun–Sam 10h–22h / Dim 11h–20h",
  closedToday: false,
  restaurantName: "L'Escale Africaine",
};

export function getSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem("settings");
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(s: Settings) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("settings", JSON.stringify(s));
}

export function isOpenNow(): boolean {
  const s = getSettings();
  if (s.closedToday) return false;
  const now = new Date();
  const day = now.getDay(); // 0 = Sun
  const h = now.getHours();
  if (day === 0) return h >= 11 && h < 20;
  return h >= 10 && h < 22;
}
