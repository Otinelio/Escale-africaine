import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { getOrders, type StoredOrder, type OrderStatus, updateOrderStatus, addOrder as addOrderStorage } from "@/lib/storage";

type Ctx = {
  orders: StoredOrder[];
  refresh: () => void;
  addOrder: (o: StoredOrder) => void;
  setStatus: (id: string, s: OrderStatus) => void;
};

const OrderCtx = createContext<Ctx | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<StoredOrder[]>([]);

  const refresh = useCallback(() => setOrders(getOrders()), []);

  useEffect(() => {
    refresh();
    const i = setInterval(refresh, 5000);
    const onStorage = (e: StorageEvent) => {
      if (e.key === "orders") refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      clearInterval(i);
      window.removeEventListener("storage", onStorage);
    };
  }, [refresh]);

  return (
    <OrderCtx.Provider
      value={{
        orders,
        refresh,
        addOrder: (o) => {
          addOrderStorage(o);
          refresh();
        },
        setStatus: (id, s) => {
          updateOrderStatus(id, s);
          refresh();
        },
      }}
    >
      {children}
    </OrderCtx.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderCtx);
  if (!ctx) throw new Error("useOrders must be inside OrderProvider");
  return ctx;
}
