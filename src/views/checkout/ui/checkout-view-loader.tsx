"use client";

import * as React from "react";
import { ShopBoundary } from "@/entities/shop";
import { CheckoutView } from "./checkout-view";

export function CheckoutViewLoader({ slug }: { slug: string }) {
  return <ShopBoundary slug={slug}>{(shop) => <CheckoutView shop={shop} />}</ShopBoundary>;
}
