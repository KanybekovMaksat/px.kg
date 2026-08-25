import type { Metadata } from "next";
import { ProductDetailLoader } from "@/views/product-detail";

export const metadata: Metadata = { title: "Товар · px.kg" };

export default function ProductPage({
  params,
}: {
  params: { shop: string; id: string };
}) {
  return <ProductDetailLoader slug={params.shop} id={params.id} />;
}
