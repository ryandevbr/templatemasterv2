import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CartItem } from "./cart-math";

interface Ctx {
  cart: CartItem[];
  favorites: string[];
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  add: (id: string, size: string) => void;
  setQty: (id: string, size: string, qty: number) => void;
  toggleFav: (id: string) => void;
}
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFav] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("rb-cart") ?? "[]"));
      setFav(JSON.parse(localStorage.getItem("rb-fav") ?? "[]"));
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("rb-cart", JSON.stringify(cart));
    localStorage.setItem("rb-fav", JSON.stringify(favorites));
  }, [cart, favorites, loaded]);

  const add = (id: string, size: string) => {
    setCart((c) => {
      const f = c.find((i) => i.id === id && i.size === size);
      return f ? c.map((i) => (i === f ? { ...i, qty: i.qty + 1 } : i)) : [...c, { id, size, qty: 1 }];
    });
  };
  const setQty = (id: string, size: string, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => !(i.id === id && i.size === size)) : c.map((i) => (i.id === id && i.size === size ? { ...i, qty } : i))));
  const toggleFav = (id: string) => setFav((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  return <StoreCtx.Provider value={{ cart, favorites, cartOpen, setCartOpen, add, setQty, toggleFav }}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore fora do StoreProvider");
  return c;
}
