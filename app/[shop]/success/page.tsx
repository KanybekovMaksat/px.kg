import { notFound } from "next/navigation";
import { OrderSuccess } from "@/views/order-success";
import { getShop } from "@/entities/shop";

export const metadata = { title: "Заказ отправлен" };

export default function SuccessPage({ params }: { params: { shop: string } }) {
  const shop = getShop(params.shop);
  if (!shop) notFound();
  return <OrderSuccess shop={shop} />;
}
