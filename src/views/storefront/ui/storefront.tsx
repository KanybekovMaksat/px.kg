import * as React from "react";
import { notFound } from "next/navigation";
import { getShop } from "@/entities/shop";
import { RetailStorefront } from "./retail-storefront";
import { ServiceStorefront } from "./service-storefront";
import { ExpertStorefront } from "./expert-storefront";

/** Dispatches to the right storefront layout by shop vertical. */
export function Storefront({ slug }: { slug: string }) {
  const shop = getShop(slug);
  if (!shop) notFound();

  switch (shop.vertical) {
    case "services":
      return <ServiceStorefront shop={shop} />;
    case "expert":
      return <ExpertStorefront shop={shop} />;
    default:
      return <RetailStorefront shop={shop} />;
  }
}
