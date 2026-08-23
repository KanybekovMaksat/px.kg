"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
  key: string;
  productId: string;
  shop: string;
  name: string;
  price: number;
  tint: string;
  qty: number;
  size?: string;
  color?: string;
}

interface CartState {
  shop: string | null;
  items: CartItem[];
  add: (item: Omit<CartItem, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

function makeKey(item: { productId: string; size?: string; color?: string }) {
  return [item.productId, item.size ?? "", item.color ?? ""].join("|");
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      shop: null,
      items: [],
      add: (item, qty = 1) =>
        set((state) => {
          // A cart belongs to one storefront — switching shops starts fresh.
          const sameShop = state.shop === item.shop;
          const base = sameShop ? state.items : [];
          const key = makeKey(item);
          const existing = base.find((i) => i.key === key);
          const items = existing
            ? base.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
            : [...base, { ...item, key, qty }];
          return { shop: item.shop, items };
        }),
      setQty: (key, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.key !== key)
              : state.items.map((i) => (i.key === key ? { ...i, qty } : i)),
        })),
      remove: (key) =>
        set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
      clear: () => set({ items: [], shop: null }),
    }),
    {
      name: "px-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

// —— Selectors / derived helpers ——
export function cartCount(items: CartItem[]): number {
  return items.reduce((n, i) => n + i.qty, 0);
}
export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
