"use client";

import * as React from "react";
import Link from "next/link";
import { Spinner } from "@/shared/ui/misc";
import { useShopBySlug } from "../model/use-shop";
import type { Shop } from "../model/types";

/**
 * Resolves a shop by subdomain username (backend, with demo mock fallback) and
 * renders `children(shop)`. Shows a loader / not-found state otherwise. Used by
 * the storefront's cart / checkout / success screens.
 */
export function ShopBoundary({
  slug,
  children,
}: {
  slug: string;
  children: (shop: Shop) => React.ReactNode;
}) {
  const { status, shop } = useShopBySlug(slug);

  if (status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }
  if (status === "notfound" || !shop) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-8 text-center">
        <div className="text-lg font-bold">Витрина не найдена</div>
        <Link
          href="https://px.kg"
          className="mt-4 text-[15px] font-semibold text-brand"
        >
          На px.kg
        </Link>
      </div>
    );
  }
  return <>{children(shop)}</>;
}
