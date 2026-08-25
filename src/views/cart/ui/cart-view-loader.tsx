"use client";

import * as React from "react";
import { ShopBoundary } from "@/entities/shop";
import { CartView } from "./cart-view";

export function CartViewLoader({ slug }: { slug: string }) {
  return <ShopBoundary slug={slug}>{(shop) => <CartView shop={shop} />}</ShopBoundary>;
}
