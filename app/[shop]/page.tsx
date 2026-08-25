import type { Metadata } from "next";
import { Storefront } from "@/views/storefront";

export const metadata: Metadata = {
  title: "Витрина · px.kg",
  description: "Витрина магазина на px.kg",
};

export default function ShopPage({ params }: { params: { shop: string } }) {
  return <Storefront slug={params.shop} />;
}
