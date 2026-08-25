"use client";

import { create } from "zustand";
import { getMyShops, type ApiShop } from "../api";

interface MyShopState {
  shop: ApiShop | null;
  loading: boolean;
  loaded: boolean;
  error: string | null;
  /** Fetch the current user's shop (first one). No-op if already loaded. */
  load: (force?: boolean) => Promise<void>;
  setShop: (s: ApiShop | null) => void;
  clear: () => void;
}

export const useMyShop = create<MyShopState>((set, get) => ({
  shop: null,
  loading: false,
  loaded: false,
  error: null,
  load: async (force = false) => {
    if (get().loading) return;
    if (get().loaded && !force) return;
    set({ loading: true, error: null });
    try {
      const shops = await getMyShops();
      set({ shop: shops[0] ?? null, loaded: true, loading: false });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Не удалось загрузить магазин",
        loading: false,
        loaded: true,
      });
    }
  },
  setShop: (s) => set({ shop: s, loaded: true }),
  clear: () => set({ shop: null, loaded: false, error: null, loading: false }),
}));
