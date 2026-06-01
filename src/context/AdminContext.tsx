import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MENU_ITEMS, type MenuItem } from "@/data/menuData";
import { BOUTIQUE_PRODUCTS, type BoutiqueProduct } from "@/data/boutiqueData";
import { getSettings, saveSettings, type Settings } from "@/lib/storage";

type Ctx = {
  menu: MenuItem[];
  setMenu: (m: MenuItem[]) => void;
  boutique: BoutiqueProduct[];
  setBoutique: (b: BoutiqueProduct[]) => void;
  settings: Settings;
  setSettings: (s: Settings) => void;
};

const AdminCtx = createContext<Ctx | null>(null);

const MENU_KEY = "menuItems";
const BOUTIQUE_KEY = "boutiqueItems";

export function AdminProvider({ children }: { children: ReactNode }) {
  const [menu, setMenuState] = useState<MenuItem[]>(MENU_ITEMS);
  const [boutique, setBoutiqueState] = useState<BoutiqueProduct[]>(BOUTIQUE_PRODUCTS);
  const [settings, setSettingsState] = useState<Settings>(getSettings());

  useEffect(() => {
    try {
      const m = window.localStorage.getItem(MENU_KEY);
      if (m) setMenuState(JSON.parse(m));
      else window.localStorage.setItem(MENU_KEY, JSON.stringify(MENU_ITEMS));
      const b = window.localStorage.getItem(BOUTIQUE_KEY);
      if (b) setBoutiqueState(JSON.parse(b));
      else window.localStorage.setItem(BOUTIQUE_KEY, JSON.stringify(BOUTIQUE_PRODUCTS));
      setSettingsState(getSettings());
    } catch {}
  }, []);

  const setMenu = (m: MenuItem[]) => {
    setMenuState(m);
    window.localStorage.setItem(MENU_KEY, JSON.stringify(m));
  };
  const setBoutique = (b: BoutiqueProduct[]) => {
    setBoutiqueState(b);
    window.localStorage.setItem(BOUTIQUE_KEY, JSON.stringify(b));
  };
  const setSettings = (s: Settings) => {
    setSettingsState(s);
    saveSettings(s);
  };

  return (
    <AdminCtx.Provider value={{ menu, setMenu, boutique, setBoutique, settings, setSettings }}>
      {children}
    </AdminCtx.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminCtx);
  if (!ctx) throw new Error("useAdmin must be inside AdminProvider");
  return ctx;
}
