import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/views/product-detail";
import { getShop } from "@/entities/shop";
import { getProduct } from "@/entities/product";

export function generateMetadata({
  params,
}: {
  params: { shop: string; id: string };
}): Metadata {
  const product = getProduct(params.id);
  return { title: product ? product.name : "Товар" };
}

export default function ProductPage({
  params,
}: {
  params: { shop: string; id: string };
}) {
  const shop = getShop(params.shop);
  const product = getProduct(params.id);
  if (!shop || !product || product.shop !== shop.slug) notFound();
  return <ProductDetail shop={shop} product={product} />;
}
