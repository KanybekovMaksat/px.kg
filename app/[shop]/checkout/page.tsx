import { CheckoutViewLoader } from "@/views/checkout";

export const metadata = { title: "Оформление · px.kg" };

export default function CheckoutPage({ params }: { params: { shop: string } }) {
  return <CheckoutViewLoader slug={params.shop} />;
}
