"use client";

import { apiRequest } from "@/shared/api/http";
import type { Shop, ShopVertical } from "./model/types";

/** Shape returned by the backend (see px-back shop.serializer). */
export interface ApiShop {
  id: string;
  username: string;
  type: string;
  vertical: ShopVertical;
  title: string;
  description?: string | null;
  city?: string | null;
  address?: string | null;
  whatsapp?: string | null;
  instagram?: string | null;
  phone?: string | null;
  logoUrl?: string | null;
  coverUrl?: string | null;
  accentColor?: string | null;
  status: string;
  itemsCount?: number;
  url?: string;
}

const DEFAULT_COVER = "linear-gradient(135deg,#e8e2d9,#dbe3ea 65%,#dfe2ec)";
const DEFAULT_TINT = "#eef1f5";

/** Map a backend shop onto the frontend Shop shape the storefront UI expects. */
export function mapApiShop(s: ApiShop): Shop {
  const mark = (s.title?.trim()?.[0] ?? s.username?.[0] ?? "•").toUpperCase();
  return {
    slug: s.username,
    name: s.title,
    vertical: s.vertical,
    category: [s.city].filter(Boolean).join(" · ") || "px.kg",
    tagline: s.description || "",
    city: s.city || "",
    hoursNote: s.itemsCount != null ? `${s.itemsCount} позиций` : "",
    address: s.address || "",
    cover: s.coverUrl ? `url(${s.coverUrl}) center/cover` : s.accentColor
      ? `linear-gradient(135deg, ${s.accentColor}, #dbe3ea)`
      : DEFAULT_COVER,
    avatarTint: s.accentColor || DEFAULT_TINT,
    avatarGlyph: mark,
    mark,
    whatsapp: s.whatsapp || "",
    instagram: s.instagram || undefined,
    phone: s.phone || s.whatsapp || "",
    open: s.status === "published",
    itemsCount: s.itemsCount ?? 0,
    logoUrl: s.logoUrl || undefined,
  };
}

export interface CreateShopInput {
  username: string;
  kind: "retail" | "flowers" | "beauty" | "expert";
  title: string;
  whatsapp?: string;
  city?: string;
  description?: string;
  instagram?: string;
}

export function checkUsername(username: string) {
  return apiRequest<{ available: boolean; reason?: string }>(
    `/shops/check-username?username=${encodeURIComponent(username)}`,
    { auth: false },
  );
}

export function createShop(input: CreateShopInput) {
  return apiRequest<ApiShop>("/shops", { method: "POST", body: input });
}

export function getMyShops() {
  return apiRequest<ApiShop[]>("/shops/me", { method: "GET" });
}

export function getApiShop(username: string) {
  return apiRequest<ApiShop>(`/shops/${encodeURIComponent(username)}`, { auth: false });
}

export function updateShop(id: string, patch: Partial<ApiShop>) {
  return apiRequest<ApiShop>(`/shops/${id}`, { method: "PATCH", body: patch });
}
