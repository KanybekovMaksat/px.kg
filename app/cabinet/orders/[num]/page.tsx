import { notFound } from "next/navigation";
import { OrderDetail } from "@/views/order-detail";
import { getOrder } from "@/entities/order";

export function generateMetadata({ params }: { params: { num: string } }) {
  return { title: `Заказ №${params.num}` };
}

export default function OrderPage({ params }: { params: { num: string } }) {
  const order = getOrder(Number(params.num));
  if (!order) notFound();
  return <OrderDetail order={order} />;
}
