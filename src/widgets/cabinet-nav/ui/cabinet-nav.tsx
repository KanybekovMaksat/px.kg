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
import { cn } from "@/shared/lib/cn";

// Tab order mirrors the prototype's cabinet tab bar
// (px.kg Prototype.dc.html): Каталог → Заказы → Витрина → Аналитика → …
// The prototype's 5th slot is "Ещё"; here it stays "Расписание" — the app's
// extra cabinet section the prototype nests under Каталог — so it isn't orphaned.
const TABS = [
  { href: routes.cabinet, label: "Каталог", Icon: LayoutGrid, match: /^\/cabinet(\/catalog)?$/ },
  { href: routes.cabinetOrders, label: "Заказы", Icon: ClipboardList, match: /^\/cabinet\/orders/ },
  { href: routes.cabinetSettings, label: "Витрина", Icon: Store, match: /^\/cabinet\/(settings|tariff)/ },
  // Аналитика — временно скрыта (вернём позже вместе с бэкендом аналитики).
  // { href: routes.cabinetAnalytics, label: "Аналитика", Icon: LineChart, match: /^\/cabinet\/(analytics|finance)/ },
  { href: routes.cabinetSchedule, label: "Расписание", Icon: CalendarDays, match: /^\/cabinet\/schedule/ },
];

export function CabinetNav() {
  const pathname = usePathname();
  return (
    <nav className="flex-none border-t border-line bg-white/95 px-1 backdrop-blur safe-bottom">
      <div className="flex">
        {TABS.map(({ href, label, Icon, match }) => {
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
