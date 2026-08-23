"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { formatSom } from "@/shared/lib/format";
import { Screen } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";
import { type Shop } from "@/entities/shop";
import { readLastOrder, type LastOrder } from "@/features/checkout";

export function OrderSuccess({ shop }: { shop: Shop }) {
  const [order, setOrder] = useState<LastOrder | null>(null);

  useEffect(() => {
    setOrder(readLastOrder());
  }, []);

  return (
    <Screen>
      <div className="px-6 py-14 text-center">
        <div className="mx-auto mb-5 grid h-[72px] w-[72px] place-items-center rounded-full bg-success-soft text-success">
          <Check className="h-9 w-9" strokeWidth={2.5} />
        </div>
        <h1 className="text-[25px] font-extrabold leading-tight tracking-[-0.02em]">
          Заказ отправлен
          <br />в WhatsApp
        </h1>
        <p className="mx-auto mt-3 max-w-[300px] text-[15px] leading-relaxed text-ink-500">
          {shop.name} ответит в чате и подтвердит{" "}
          {shop.vertical === "services" ? "запись" : "доставку"}.
        </p>

        {order && (
          <div className="mt-6 rounded-[20px] border border-line p-[18px] text-left text-sm leading-[1.7] text-ink-600">
            <div className="mb-2 text-[15px] font-bold text-ink">Заказ №{order.num}</div>
            {order.lines.map((l, i) => (
              <div key={i} className="flex justify-between gap-3">
                <span>
                  {l.name}
                  {l.size || l.color ? (
                    <span className="text-ink-400">
                      {" "}
                      ({[l.size, l.color].filter(Boolean).join(", ")})
                    </span>
                  ) : null}{" "}
                  ×{l.qty}
                </span>
                <span className="whitespace-nowrap">{formatSom(l.price * l.qty)}</span>
              </div>
            ))}
            {order.date && (
              <div className="mt-1.5 text-ink-500">
                Доставка {order.date}
                {order.slot ? `, ${order.slot}` : ""}
              </div>
            )}
            {order.delivery > 0 && (
              <div className="mt-1.5 flex justify-between">
                <span>Доставка</span>
                <span>{formatSom(order.delivery)}</span>
              </div>
            )}
            <div className="mt-2 flex justify-between font-bold text-ink">
              <span>Итого</span>
              <span>{formatSom(order.total)}</span>
            </div>
          </div>
        )}

        {order?.whatsapp && (
          <Button asChild variant="whatsapp" size="md" className="mt-5">
            <a href={order.whatsapp} target="_blank" rel="noreferrer">
              Открыть чат
            </a>
          </Button>
        )}
        <Link
          href={routes.shop(shop.slug)}
          className="mt-3.5 inline-block text-[15px] font-medium text-ink-500"
        >
          Вернуться в витрину
        </Link>
      </div>
    </Screen>
  );
}
