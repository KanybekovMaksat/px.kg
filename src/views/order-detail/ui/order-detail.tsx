"use client";

import * as React from "react";
import { Check, MessageCircle, Phone } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatSom } from "@/shared/lib/format";
import { useMounted } from "@/shared/lib/use-mounted";
import { Screen, StickyBar } from "@/shared/ui/screen";
import { TopBar } from "@/shared/ui/top-bar";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { SectionLabel } from "@/shared/ui/misc";
import { ORDER_STATUS, type Order, type OrderStatus } from "@/entities/order";
import { useOrderStatus, actionsFor, STATUS_PIPELINE } from "@/features/order-status";

function historyFor(status: OrderStatus, date: string) {
  if (status === "canceled") {
    return [
      { status: "new" as OrderStatus, time: date },
      { status: "canceled" as OrderStatus, time: "—" },
    ];
  }
  const idx = STATUS_PIPELINE.indexOf(status);
  return STATUS_PIPELINE.slice(0, idx + 1).map((s, i) => ({
    status: s,
    time: i === 0 ? date : "",
  }));
}

export function OrderDetail({ order }: { order: Order }) {
  const mounted = useMounted();
  const override = useOrderStatus((s) => s.overrides[order.num]);
  const setStatus = useOrderStatus((s) => s.setStatus);

  const status = mounted && override ? override : order.status;
  const st = ORDER_STATUS[status];
  const actions = actionsFor(status);
  const paid = status === "done";
  const fullPhone = `+996 ${order.phone}`;
  const waDigits = fullPhone.replace(/\D/g, "");
  const lines = order.items.split(", ");
  const history = historyFor(status, order.date);

  return (
    <Screen
      header={
        <TopBar
          title={`Заказ №${order.num}`}
          subtitle={order.date}
          backHref={routes.cabinetOrders}
          right={<Badge tone={st.tone}>{st.label}</Badge>}
        />
      }
      bottom={
        actions.length > 0 ? (
          <StickyBar>
            <div className="flex gap-2.5">
              {actions.map((a) => (
                <Button
                  key={a.to}
                  variant={a.tone === "danger" ? "outline" : a.tone === "soft" ? "soft" : "brand"}
                  className={cn(
                    "h-[52px] flex-1",
                    a.tone === "danger" && "border-danger-line text-danger",
                  )}
                  onClick={() => setStatus(order.num, a.to)}
                >
                  {a.label}
                </Button>
              ))}
            </div>
          </StickyBar>
        ) : undefined
      }
    >
      <div className="p-4">
        {/* State: sum + payment */}
        <div className="rounded-[18px] border border-line p-4">
          <div className="flex items-baseline justify-between">
            <div className="text-[13px] text-ink-500">Сумма заказа</div>
            <div
              className={cn(
                "rounded-pill px-2.5 py-1 text-[11px] font-bold",
                paid ? "bg-success-soft text-success" : "bg-warn-soft text-warn-ink",
              )}
            >
              {paid ? "Оплачен" : "Оплата ожидается"}
            </div>
          </div>
          <div className="mt-1 text-[28px] font-extrabold tracking-[-0.02em]">
            {formatSom(order.sum)}
          </div>
        </div>

        {/* Content: items */}
        <SectionLabel className="mb-2.5 mt-6">Состав</SectionLabel>
        <div className="flex flex-col gap-px overflow-hidden rounded-[16px] bg-line-soft">
          {lines.map((l, i) => (
            <div key={i} className="bg-white px-4 py-3 text-[15px]">
              {l}
            </div>
          ))}
        </div>

        {/* Contact */}
        <SectionLabel className="mb-2.5 mt-6">Клиент</SectionLabel>
        <div className="rounded-[16px] border border-line p-4">
          <div className="text-[15px] font-semibold">{order.client}</div>
          <div className="mt-0.5 text-[13px] text-ink-500">{fullPhone}</div>
          <div className="mt-3 flex gap-2.5">
            <a
              href={`tel:${fullPhone.replace(/\s/g, "")}`}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[14px] bg-line-soft text-[15px] font-semibold hover:bg-line"
            >
              <Phone className="h-4 w-4" /> Позвонить
            </a>
            <a
              href={`https://wa.me/${waDigits}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[14px] bg-success text-[15px] font-semibold text-white hover:bg-success-bright"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <div className="mt-3.5 border-t border-line-soft pt-3 text-sm leading-relaxed text-ink-600">
            <div className="text-ink-400">Доставка</div>
            Бишкек, ул. Киевская 95, кв. 12
            <div className="mt-2 text-ink-400">Комментарий</div>
            Позвонить за 30 минут, домофон 12К
          </div>
        </div>

        {/* Status history */}
        <SectionLabel className="mb-3 mt-6">История статуса</SectionLabel>
        <div className="relative pl-6">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
          <div className="flex flex-col gap-4">
            {history.map((h, i) => {
              const hs = ORDER_STATUS[h.status];
              const last = i === history.length - 1;
              return (
                <div key={i} className="relative">
                  <span
                    className={cn(
                      "absolute -left-6 top-0.5 grid h-3.5 w-3.5 place-items-center rounded-full",
                      last ? "bg-brand text-white" : "bg-line",
                    )}
                  >
                    {last && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                  </span>
                  <div className="flex items-baseline justify-between">
                    <div
                      className={cn(
                        "text-sm font-semibold",
                        last ? "text-ink" : "text-ink-500",
                      )}
                    >
                      {hs.label}
                    </div>
                    {h.time && <div className="text-xs text-ink-400">{h.time}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Screen>
  );
}
