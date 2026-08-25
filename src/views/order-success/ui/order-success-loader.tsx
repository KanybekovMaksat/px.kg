"use client";

import * as React from "react";
import { ShopBoundary } from "@/entities/shop";
import { OrderSuccess } from "./order-success";

export function OrderSuccessLoader({ slug }: { slug: string }) {
  return <ShopBoundary slug={slug}>{(shop) => <OrderSuccess shop={shop} />}</ShopBoundary>;
}
