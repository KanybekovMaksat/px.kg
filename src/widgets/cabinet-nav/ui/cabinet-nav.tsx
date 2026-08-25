"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ClipboardList,
  LayoutGrid,
  Store,
} from "lucide-react";
import { routes } from "@/shared/config/routes";
import { useMyShop } from "@/entities/shop";
import { cn } from "@/shared/lib/cn";

type Tab = { href: string; label: string; Icon: typeof LayoutGrid; match: RegExp };

const CATALOG: Tab = { href: routes.cabinet, label: "Каталог", Icon: LayoutGrid, match: /^\/cabinet(\/catalog)?$/ };
const ORDERS: Tab = { href: routes.cabinetOrders, label: "Заказы", Icon: ClipboardList, match: /^\/cabinet\/orders/ };
const STOREFRONT: Tab = { href: routes.cabinetSettings, label: "Витрина", Icon: Store, match: /^\/cabinet\/(settings|tariff)/ };
const SCHEDULE: Tab = { href: routes.cabinetSchedule, label: "Расписание", Icon: CalendarDays, match: /^\/cabinet\/schedule/ };
// Аналитика — временно скрыта (вернём вместе с бэкендом аналитики).

export function CabinetNav() {
  const pathname = usePathname();
  const vertical = useMyShop((s) => s.shop?.vertical);

  // Bottom nav depends on the business type: goods (retail) sells products and
  // has no booking calendar; services/expert add Расписание.
  const tabs: Tab[] =
    vertical === "services" || vertical === "expert"
      ? [CATALOG, ORDERS, STOREFRONT, SCHEDULE]
      : [CATALOG, ORDERS, STOREFRONT];

  return (
    <nav className="flex-none border-t border-line bg-white/95 px-1 backdrop-blur safe-bottom">
      <div className="flex">
        {tabs.map(({ href, label, Icon, match }) => {
          const active = match.test(pathname);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 py-2",
                active ? "text-brand" : "text-ink-400",
              )}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.4 : 1.9} />
              <span className="text-[11px] font-semibold">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
