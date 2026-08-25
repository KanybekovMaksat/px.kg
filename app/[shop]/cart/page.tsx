import { CartViewLoader } from "@/views/cart";

export const metadata = { title: "Корзина · px.kg" };

export default function CartPage({ params }: { params: { shop: string } }) {
  return <CartViewLoader slug={params.shop} />;
}
