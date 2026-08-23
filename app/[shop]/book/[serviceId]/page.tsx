import { notFound } from "next/navigation";
import { BookingFlow, type BookingItem } from "@/views/booking";
import { getShop } from "@/entities/shop";
import { getService, getPackage } from "@/entities/service";
import { formatSom } from "@/shared/lib/format";

export const metadata = { title: "Запись" };

export default function BookPage({
  params,
}: {
  params: { shop: string; serviceId: string };
}) {
  const shop = getShop(params.shop);
  if (!shop) notFound();

  const service = getService(params.serviceId);
  const pkg = getPackage(params.serviceId);

  let item: BookingItem;
  let withMaster: boolean;

  if (service) {
    item = {
      title: service.name,
      sub: `${service.durationMin} мин · ${formatSom(service.price)}`,
      price: service.price,
      durationLabel: `${service.durationMin} мин`,
    };
    withMaster = true;
  } else if (pkg) {
    item = {
      title: pkg.name,
      sub: `${pkg.mode} · ${pkg.dur} · ${formatSom(pkg.price)}`,
      price: pkg.price,
      durationLabel: pkg.dur,
    };
    withMaster = false;
  } else {
    notFound();
  }

  return <BookingFlow shop={shop} item={item} withMaster={withMaster} />;
}
