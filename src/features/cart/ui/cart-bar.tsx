"use client";

import * as React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { formatSom, positionsLabel } from "@/shared/lib/format";
import { useMounted } from "@/shared/lib/use-mounted";
import { useCart, cartCount, cartTotal } from "../model/store";

/**
 * Floating "Корзина · N позиций · сумма" bar. Render inside a <Screen bottom={…}>
 * slot so it pins to the bottom of the viewport. Returns null when empty.
 */
export function CartBar({ shop }: { shop: string }) {
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const activeShop = useCart((s) => s.shop);

  if (!mounted) return null;
  const relevant = activeShop === shop ? items : [];
  const count = cartCount(relevant);
  if (count === 0) return null;

  return (
    <div className="px-4 pb-4 pt-2 safe-bottom">
      <Link
        href={routes.cart(shop)}
        className="flex h-14 animate-rise items-center justify-between rounded-[18px] bg-ink px-5 text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,.35)]"
      >
        <span className="flex items-center gap-2 text-[15px] font-semibold">
          <ShoppingBag className="h-[18px] w-[18px]" />
          Корзина · {positionsLabel(count)}
        </span>
        <span className="text-base font-bold">{formatSom(cartTotal(relevant))}</span>
      </Link>
    </div>
  );
}
