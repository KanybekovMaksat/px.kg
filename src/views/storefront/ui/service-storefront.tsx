import * as React from "react";
import Link from "next/link";
import { routes } from "@/shared/config/routes";
import { Screen } from "@/shared/ui/screen";
import { SectionLabel } from "@/shared/ui/misc";
import { formatSom } from "@/shared/lib/format";
import { type Shop } from "@/entities/shop";
import { servicesByShop } from "@/entities/service";
import { ShopHero, ShopInfoCard } from "@/widgets/shop-hero";

export function ServiceStorefront({ shop }: { shop: Shop }) {
  const services = servicesByShop(shop.slug);
  const groups = Array.from(new Set(services.map((s) => s.group)));

  return (
    <Screen>
      <ShopHero shop={shop} />

      <div className="px-4 pt-5">
        {groups.map((group) => (
          <div key={group} className="mb-6">
            <SectionLabel className="mb-2.5">{group}</SectionLabel>
            <div className="flex flex-col gap-2.5">
              {services
                .filter((s) => s.group === group)
                .map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center gap-3 rounded-[18px] border border-line p-4"
                  >
                    <div className="flex-1">
                      <div className="text-base font-semibold leading-snug">
                        {s.name}
                      </div>
                      <div className="mt-1 text-[13px] text-ink-500">
                        {s.durationMin} мин · {formatSom(s.price)}
                      </div>
                    </div>
                    <Link
                      href={routes.book(shop.slug, s.id)}
                      className="flex-none rounded-pill bg-brand px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      Записаться
                    </Link>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <ShopInfoCard shop={shop} />
      <div className="h-6" />
    </Screen>
  );
}
