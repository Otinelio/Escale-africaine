// Default placeholder — admin can change in settings.
export const DEFAULT_WHATSAPP = "+228XXXXXXXXXX";

function getNumber(): string {
  if (typeof window === "undefined") return DEFAULT_WHATSAPP;
  try {
    const raw = window.localStorage.getItem("settings");
    if (raw) {
      const s = JSON.parse(raw);
      if (s?.whatsapp) return s.whatsapp;
    }
  } catch {}
  return DEFAULT_WHATSAPP;
}

function clean(n: string) {
  return n.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${clean(getNumber())}?text=${encodeURIComponent(message)}`;
}

export type CartLine = {
  id: string;
  name: string;
  qty: number;
  price: number;
  variant?: string;
};

const fmt = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

export function buildOrderMessage(opts: {
  lines: CartLine[];
  total: number;
  mode: "Livraison" | "À emporter";
  address?: string;
}): string {
  const rows = opts.lines
    .map((l) => `${l.name}${l.variant ? ` (${l.variant})` : ""} x${l.qty} - ${fmt(l.price * l.qty)}`)
    .join("\n");
  return [
    "Nouvelle Commande - L'Escale Africaine",
    "-----------------------------------------",
    rows,
    "-----------------------------------------",
    `Total : ${fmt(opts.total)}`,
    `Type : ${opts.mode}`,
    opts.address ? `Adresse : ${opts.address}` : null,
    "-----------------------------------------",
    "Merci !",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildBoutiqueMessage(opts: {
  lines: CartLine[];
  total: number;
  mode: "Livraison" | "À récupérer en boutique";
  address?: string;
  name?: string;
}): string {
  const rows = opts.lines
    .map((l) => `${l.name}${l.variant ? ` (${l.variant})` : ""} x${l.qty} - ${fmt(l.price * l.qty)}`)
    .join("\n");
  return [
    "Commande Boutique - L'Escale Africaine",
    "-----------------------------------------",
    rows,
    "-----------------------------------------",
    `Total : ${fmt(opts.total)}`,
    `Mode : ${opts.mode}`,
    opts.address ? `Adresse : ${opts.address}` : null,
    opts.name ? `Nom : ${opts.name}` : null,
    "-----------------------------------------",
    "Merci pour votre commande !",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildDevisMessage(opts: {
  name: string;
  phone: string;
  type: string;
  people: string;
  date: string;
  budget?: string;
  message?: string;
}): string {
  return [
    "Demande de Devis Traiteur - L'Escale Africaine",
    "-----------------------------------------",
    `Nom : ${opts.name}`,
    `Téléphone : ${opts.phone}`,
    `Type d'événement : ${opts.type}`,
    `Nombre de personnes : ${opts.people}`,
    `Date : ${opts.date}`,
    opts.budget ? `Budget estimé : ${opts.budget}` : null,
    opts.message ? `Message : ${opts.message}` : null,
    "-----------------------------------------",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildReservationMessage(opts: {
  name: string;
  phone: string;
  date: string;
  time: string;
  people: string;
  note?: string;
}): string {
  return [
    "Réservation de Table - L'Escale Africaine",
    "-----------------------------------------",
    `Nom : ${opts.name}`,
    `Téléphone : ${opts.phone}`,
    `Date : ${opts.date}`,
    `Heure : ${opts.time}`,
    `Personnes : ${opts.people}`,
    opts.note ? `Note : ${opts.note}` : null,
    "-----------------------------------------",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildContactMessage(opts: { name: string; phone: string; message: string }) {
  return [
    "Message - L'Escale Africaine",
    "-----------------------------------------",
    `Nom : ${opts.name}`,
    `Téléphone : ${opts.phone}`,
    `Message : ${opts.message}`,
    "-----------------------------------------",
  ].join("\n");
}
