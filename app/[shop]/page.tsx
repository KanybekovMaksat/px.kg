import type { Metadata } from "next";
import { Storefront } from "@/views/storefront";
import { getShop, SHOP_LIST } from "@/entities/shop";

export function generateStaticParams() {
  return SHOP_LIST.map((s) => ({ shop: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { shop: string };
}): Metadata {
  const shop = getShop(params.shop);
  if (!shop) return { title: "Витрина не найдена" };
  return {
    title: shop.name,
    description: shop.tagline,
  };
}

export default function ShopPage({ params }: { params: { shop: string } }) {
  return <Storefront slug={params.shop} />;
}
