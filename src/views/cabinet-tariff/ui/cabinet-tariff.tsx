"use client";

import * as React from "react";
import { useState } from "react";
import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { SectionLabel } from "@/shared/ui/misc";
import { Button } from "@/shared/ui/button";
import { TopBar } from "@/shared/ui/top-bar";
import { routes } from "@/shared/config/routes";

const PAYMENTS = [
  { id: "mbank", name: "MBank", mark: "M", tint: "#fee2e2", fg: "#dc2626" },
  { id: "odengi", name: "O!Деньги", mark: "O!", tint: "#fef9c3", fg: "#ca8a04" },
  { id: "elsom", name: "Элсом", mark: "Э", tint: "#dbeafe", fg: "#2563eb" },
  { id: "bakai", name: "Bakai", mark: "B", tint: "#dcfce7", fg: "#16a34a" },
  { id: "card", name: "Visa / MC", mark: "▬", tint: "#f5f5f5", fg: "#0a0a0a" },
];

export function CabinetTariff() {
  const [method, setMethod] = useState("mbank");

  return (
    <div className="flex min-h-full flex-col">
      <TopBar title="Тариф" backHref={routes.cabinetSettings} />
      <div className="px-4 pb-6 pt-4">
        {/* Trial banner */}
        <div className="rounded-[20px] border border-warn-line bg-warn-soft p-[18px]">
          <div className="flex items-center gap-2.5">
            <Badge tone="warn">Триал</Badge>
            <div className="text-[13px] font-semibold text-warn-ink">Осталось 3 дня</div>
          </div>
          <div className="mt-3 text-[19px] font-extrabold leading-tight">
            Витрина отключится 25 августа
          </div>
          <p className="mt-2 text-sm leading-snug text-warn-ink/90">
            Ссылка перестанет открываться у покупателей. Товары и заказы сохранятся.
          </p>
        </div>

        {/* Plan */}
        <div className="mt-3 rounded-[20px] border border-line p-[18px]">
          <div className="flex items-baseline justify-between">
            <div className="text-[17px] font-bold">Витрина, месяц</div>
            <div className="text-[22px] font-extrabold">490 сом</div>
          </div>
          <p className="mt-2 text-sm leading-snug text-ink-500">
            Неограниченно товаров, заказы, аналитика, свой адрес.
          </p>
        </div>

        <SectionLabel className="mb-2.5 mt-6">Способ оплаты</SectionLabel>
        <div className="grid grid-cols-2 gap-2.5">
          {PAYMENTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setMethod(p.id)}
              className={cn(
                "flex h-[70px] items-center gap-3 rounded-[16px] border bg-white px-3.5 transition",
                method === p.id ? "border-brand ring-1 ring-brand" : "border-line",
              )}
            >
              <div
                className="grid h-9 w-9 place-items-center rounded-[10px] text-sm font-extrabold"
                style={{ background: p.tint, color: p.fg }}
              >
                {p.mark}
              </div>
              <div className="text-[15px] font-semibold">{p.name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 mt-auto border-t border-line-soft bg-white px-4 pb-4 pt-3">
        <Button size="md">Оплатить 490 сом</Button>
      </div>
    </div>
  );
}
