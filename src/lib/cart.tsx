import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STICKERS, type Sticker } from "@/data/stickers";

export type CartLine = { sticker: Sticker; quantity: number };

type CartContextValue = {
  items: Record<string, number>;
  lines: CartLine[];
  count: number;
  subtotal: number;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "lavaas-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw) as Record<string, number>);
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = STICKERS.filter((s) => (items[s.id] ?? 0) > 0).map((sticker) => ({
      sticker,
      quantity: items[sticker.id]!,
    }));

    return {
      items,
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal: lines.reduce((sum, l) => sum + l.sticker.price * l.quantity, 0),
      increment: (id) => setItems((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })),
      decrement: (id) =>
        setItems((c) => {
          const next = (c[id] ?? 0) - 1;
          const copy = { ...c };
          if (next <= 0) delete copy[id];
          else copy[id] = next;
          return copy;
        }),
      remove: (id) =>
        setItems((c) => {
          const copy = { ...c };
          delete copy[id];
          return copy;
        }),
      clear: () => setItems({}),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
