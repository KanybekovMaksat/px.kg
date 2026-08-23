"use client";

export interface LastOrderLine {
  name: string;
  qty: number;
  price: number;
  size?: string;
  color?: string;
}

export interface LastOrder {
  num: number;
  shopSlug: string;
  shopName: string;
  lines: LastOrderLine[];
  subtotal: number;
  delivery: number;
  total: number;
  customer: string;
  date?: string;
  slot?: string;
  whatsapp: string;
}

const KEY = "px-last-order";

export function saveLastOrder(order: LastOrder) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    /* ignore */
  }
}

export function readLastOrder(): LastOrder | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LastOrder) : null;
  } catch {
    return null;
  }
}

export function nextOrderNumber(): number {
  return 1042 + Math.floor(Math.random() * 40);
}
