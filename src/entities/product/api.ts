"use client";

import { apiRequest } from "@/shared/api/http";
import { mapApiShop, type ApiShop } from "@/entities/shop/api";
import type { Shop } from "@/entities/shop";
import type { Product, ShopCategory } from "./model/types";

export interface ApiMedia {
  id: string;
  url: string;
  thumbUrl?: string | null;
  position: number;
}
export interface ApiItem {
  id: string;
  shopId: string;
  categoryId?: string | null;
  title: string;
  description?: string | null;
  price: number | null;
  priceType: string;
  currency: string;
  inStock: boolean;
  isVisible: boolean;
  position: number;
  viewsCount?: number;
  media: ApiMedia[];
}
export interface ApiCategory {
  id: string;
  title: string;
  position: number;
}

const CARD_TINT = "linear-gradient(160deg,#f1eee9,#e4e7ec)";

/** Map a backend item onto the frontend Product shape. */
export function mapApiItem(it: ApiItem, shopSlug: string): Product {
  return {
    id: it.id,
    shop: shopSlug,
    name: it.title,
    price: it.price ?? 0,
    tint: CARD_TINT,
    category: it.categoryId ?? "all",
    inStock: it.inStock,
    variant: "simple",
    description: it.description ?? undefined,
    image: it.media?.[0]?.url,
    images: it.media?.map((m) => m.url),
    views: it.viewsCount,
  };
}

export function mapApiCategories(cats: ApiCategory[]): ShopCategory[] {
  return [{ id: "all", name: "Все" }, ...cats.map((c) => ({ id: c.id, name: c.title }))];
}

export interface StorefrontData {
  shop: Shop;
  items: Product[];
  categories: ShopCategory[];
}

/** Public one-call storefront load by subdomain username. */
export async function getStorefront(username: string): Promise<StorefrontData> {
  const res = await apiRequest<{
    shop: ApiShop;
    items: ApiItem[];
    categories: ApiCategory[];
  }>(`/storefront/${encodeURIComponent(username)}`, { auth: false });
  return {
    shop: mapApiShop(res.shop),
    items: res.items.map((it) => mapApiItem(it, res.shop.username)),
    categories: mapApiCategories(res.categories),
  };
}

// ─── Owner (cabinet) ────────────────────────────────────────

export function listOwnedItems(shopId: string) {
  return apiRequest<ApiItem[]>(`/shops/${shopId}/items`, { method: "GET" });
}

export interface ItemInput {
  title: string;
  price?: number;
  priceType?: "fixed" | "from" | "on_request";
  currency?: string;
  inStock?: boolean;
  isVisible?: boolean;
  categoryId?: string;
  description?: string;
  media?: { url: string; thumbUrl?: string }[];
}

export function createItem(shopId: string, input: ItemInput) {
  return apiRequest<ApiItem>(`/shops/${shopId}/items`, { method: "POST", body: input });
}
export function updateItem(itemId: string, patch: Partial<ItemInput> & { position?: number }) {
  return apiRequest<ApiItem>(`/items/${itemId}`, { method: "PATCH", body: patch });
}
export function deleteItem(itemId: string) {
  return apiRequest<{ ok: boolean }>(`/items/${itemId}`, { method: "DELETE" });
}

export function listCategories(shopId: string) {
  return apiRequest<ApiCategory[]>(`/shops/${shopId}/categories`, { auth: false });
}
export function createCategory(shopId: string, title: string) {
  return apiRequest<ApiCategory>(`/shops/${shopId}/categories`, {
    method: "POST",
    body: { title },
  });
}
