import { notFound } from "next/navigation";
import { CheckoutView } from "@/views/checkout";
import { getShop } from "@/entities/shop";

export const metadata = { title: "Оформление" };

export default function CheckoutPage({ params }: { params: { shop: string } }) {
  const shop = getShop(params.shop);
  if (!shop) notFound();
  return <CheckoutView shop={shop} />;
}
