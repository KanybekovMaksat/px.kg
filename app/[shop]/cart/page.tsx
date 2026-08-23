import { notFound } from "next/navigation";
import { CartView } from "@/views/cart";
import { getShop } from "@/entities/shop";

export const metadata = { title: "Корзина" };

export default function CartPage({ params }: { params: { shop: string } }) {
  const shop = getShop(params.shop);
  if (!shop) notFound();
  return <CartView shop={shop} />;
}
