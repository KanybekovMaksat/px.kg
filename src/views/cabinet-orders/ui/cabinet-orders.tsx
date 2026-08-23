"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatSom } from "@/shared/lib/format";
import { useMounted } from "@/shared/lib/use-mounted";
import { Badge } from "@/shared/ui/badge";
import { BottomSheet, SheetTitle } from "@/shared/ui/sheet";
import {
  ORDERS,
  ORDER_FILTERS,
  ORDER_STATUS,
  type Order,
  type OrderStatus,
} from "@/entities/order";
import { useOrderStatus, STATUS_PIPELINE } from "@/features/order-status";

const SHEET_STATUSES: OrderStatus[] = [...STATUS_PIPELINE, "canceled"];

export function CabinetOrders() {
  const mounted = useMounted();
  const overrides = useOrderStatus((s) => s.overrides);
  const setStatus = useOrderStatus((s) => s.setStatus);
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [sheetFor, setSheetFor] = useState<number | null>(null);

  const effective = (o: Order): OrderStatus =>
    mounted && overrides[o.num] ? overrides[o.num] : o.status;

  const orders = ORDERS.filter(
    (o) => filter === "all" || effective(o) === filter,
  );
  const sheetOrder = ORDERS.find((o) => o.num === sheetFor);

  return (
    <>
      <div className="sticky top-0 z-20 border-b border-line-soft bg-white px-4 pb-3 pt-3.5">
        <h1 className="text-[22px] font-extrabold tracking-[-0.02em]">Заказы</h1>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {ORDER_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "flex-none rounded-pill px-3.5 py-2 text-[13px] font-semibold transition",
                filter === f.id
                  ? "bg-ink text-white"
                  : "border border-line bg-white text-ink",
              )}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 px-4 py-3.5 pb-6">
        {orders.length > 0 ? (
          orders.map((o) => {
            const st = ORDER_STATUS[effective(o)];
            return (
              <div key={o.num} className="rounded-[20px] border border-line bg-white p-4">
                <Link href={routes.cabinetOrder(o.num)} className="block">
                  <div className="flex items-center justify-between">
                    <div className="text-base font-bold">№{o.num}</div>
                    <Badge tone={st.tone}>{st.label}</Badge>
                  </div>
                  <div className="mt-1 text-xs text-ink-400">{o.date}</div>
                  <div className="mt-2.5 text-[15px] font-semibold">{o.client}</div>
                  <div className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    {o.items}
                  </div>
                  <div className="mt-3 text-[17px] font-extrabold">{formatSom(o.sum)}</div>
                </Link>
                <div className="mt-3 flex gap-2 border-t border-line-soft pt-3">
                  <button
                    onClick={() => setSheetFor(o.num)}
                    className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-pill bg-line-soft text-sm font-semibold hover:bg-line"
                  >
                    Статус <ChevronDown className="h-4 w-4" />
                  </button>
                  <a
                    href={`tel:+996${o.phone.replace(/\s/g, "")}`}
                    className="flex h-10 items-center gap-1.5 rounded-pill bg-line-soft px-3.5 text-sm font-semibold hover:bg-line"
                  >
                    <Phone className="h-4 w-4" /> {o.phone}
                  </a>
                  <a
                    href={`https://wa.me/996${o.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="grid h-10 w-10 place-items-center rounded-pill bg-success text-white"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-16 text-center text-[15px] text-ink-500">
            В этой категории пока нет заказов.
          </div>
        )}
      </div>

      {/* Inline status change */}
      <BottomSheet open={sheetFor !== null} onOpenChange={(o) => !o && setSheetFor(null)}>
        {sheetOrder && (
          <div className="px-5 pb-2">
            <SheetTitle className="text-lg font-bold">
              Статус заказа №{sheetOrder.num}
            </SheetTitle>
            <div className="mt-3 flex flex-col gap-1.5">
              {SHEET_STATUSES.map((s) => {
                const on = effective(sheetOrder) === s;
                const meta = ORDER_STATUS[s];
                return (
                  <button
                    key={s}
                    onClick={() => {
                      setStatus(sheetOrder.num, s);
                      setSheetFor(null);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition",
                      on ? "border-brand bg-brand-tint" : "border-line",
                    )}
                  >
                    <span className="text-[15px] font-semibold">{meta.label}</span>
                    <Badge tone={meta.tone}>{meta.label}</Badge>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </BottomSheet>
    </>
  );
}
