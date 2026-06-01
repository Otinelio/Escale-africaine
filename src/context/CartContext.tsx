import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  variant?: string;
  source: "menu" | "boutique";
};

type State = { items: CartItem[]; open: boolean };

type Action =
  | { type: "add"; item: Omit<CartItem, "qty">; qty?: number }
  | { type: "remove"; key: string }
  | { type: "setQty"; key: string; qty: number }
  | { type: "clear" }
  | { type: "open"; value: boolean }
  | { type: "hydrate"; items: CartItem[] };

const KEY = "cart";
const keyOf = (i: { id: string; variant?: string }) => `${i.id}::${i.variant ?? ""}`;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add": {
      const k = keyOf(action.item);
      const existing = state.items.find((it) => keyOf(it) === k);
      const qty = action.qty ?? 1;
      const items = existing
        ? state.items.map((it) => (keyOf(it) === k ? { ...it, qty: it.qty + qty } : it))
        : [...state.items, { ...action.item, qty }];
      return { ...state, items };
    }
    case "remove":
      return { ...state, items: state.items.filter((it) => keyOf(it) !== action.key) };
    case "setQty": {
      if (action.qty <= 0) return { ...state, items: state.items.filter((it) => keyOf(it) !== action.key) };
      return { ...state, items: state.items.map((it) => (keyOf(it) === action.key ? { ...it, qty: action.qty } : it)) };
    }
    case "clear":
      return { ...state, items: [] };
    case "open":
      return { ...state, open: action.value };
    case "hydrate":
      return { ...state, items: action.items };
    default:
      return state;
  }
}

type Ctx = {
  items: CartItem[];
  open: boolean;
  count: number;
  total: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  setOpen: (v: boolean) => void;
  keyOf: typeof keyOf;
};

const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], open: false });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) dispatch({ type: "hydrate", items: JSON.parse(raw) });
    } catch {}
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state.items));
    } catch {}
  }, [state.items]);

  const count = state.items.reduce((n, i) => n + i.qty, 0);
  const total = state.items.reduce((n, i) => n + i.qty * i.price, 0);

  return (
    <CartCtx.Provider
      value={{
        items: state.items,
        open: state.open,
        count,
        total,
        add: (item, qty) => dispatch({ type: "add", item, qty }),
        remove: (key) => dispatch({ type: "remove", key }),
        setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
        clear: () => dispatch({ type: "clear" }),
        setOpen: (v) => dispatch({ type: "open", value: v }),
        keyOf,
      }}
    >
      {children}
    </CartCtx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
