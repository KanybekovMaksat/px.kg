"use client";

import { useEffect, useState } from "react";
import { getApiShop, mapApiShop } from "../api";
import { getShop } from "./mock";
import type { Shop } from "./types";

export type ShopLoad =
  | { status: "loading"; shop: null }
  | { status: "ready"; shop: Shop }
  | { status: "notfound"; shop: null };

/**
 * Resolve a Shop by subdomain username from the backend, falling back to the
 * demo mock shops (aigul, tokshop…) so existing demos keep working.
 */
export function useShopBySlug(slug: string): ShopLoad {
  const [state, setState] = useState<ShopLoad>({ status: "loading", shop: null });

  useEffect(() => {
    let alive = true;
    setState({ status: "loading", shop: null });
    getApiShop(slug)
      .then((api) => alive && setState({ status: "ready", shop: mapApiShop(api) }))
      .catch(() => {
        const mock = getShop(slug);
        if (alive) {
          setState(mock ? { status: "ready", shop: mock } : { status: "notfound", shop: null });
        }
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  return state;
}
