import { OrderSuccessLoader } from "@/views/order-success";

export const metadata = { title: "Заказ отправлен · px.kg" };

export default function SuccessPage({ params }: { params: { shop: string } }) {
  return <OrderSuccessLoader slug={params.shop} />;
}
