"use client";

import * as React from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { formatSom, positionsLabel } from "@/shared/lib/format";
import { useMounted } from "@/shared/lib/use-mounted";
import { Screen, StickyBar } from "@/shared/ui/screen";
import { TopBar } from "@/shared/ui/top-bar";
import { Button } from "@/shared/ui/button";
import { Tint } from "@/shared/ui/tint";
import { QtyStepper } from "@/shared/ui/misc";
import { type Shop } from "@/entities/shop";
import { useCart, cartTotal, cartCount } from "@/features/cart";

const DELIVERY = 300;

export function CartView({ shop }: { shop: Shop }) {
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const activeShop = useCart((s) => s.shop);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  const relevant = mounted && activeShop === shop.slug ? items : [];
  const count = cartCount(relevant);
  const subtotal = cartTotal(relevant);
  const withDelivery = shop.vertical === "retail" && shop.slug === "aigul";
  const total = subtotal + (withDelivery && count > 0 ? DELIVERY : 0);

  if (mounted && count === 0) {
    return (
      <Screen header={<TopBar title="Корзина" backHref={routes.shop(shop.slug)} />}>
        <div className="px-6 pt-10 text-center">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-[20px] bg-line-soft text-2xl text-ink-400">
            ▢
          </div>
          <div className="text-lg font-bold">Корзина пуста</div>
          <div className="mt-2 text-sm leading-relaxed text-ink-500">
            Добавьте позиции из каталога — потом отправим заказ в WhatsApp одним
            сообщением.
          </div>
          <Button asChild size="md" className="mt-5">
            <Link href={routes.shop(shop.slug)}>В каталог</Link>
          </Button>
        </div>
      </Screen>
    );
  }

  return (
    <Screen
      header={<TopBar title={`Корзина · ${count}`} backHref={routes.shop(shop.slug)} />}
      bottom={
        <StickyBar>
          <div className="mb-3 space-y-1.5">
            <div className="flex justify-between text-sm text-ink-500">
              <span>{positionsLabel(count)}</span>
              <span>{formatSom(subtotal)}</span>
            </div>
            {withDelivery && (
              <div className="flex justify-between text-sm text-ink-500">
                <span>Доставка</span>
                <span>{formatSom(DELIVERY)}</span>
              </div>
            )}
            <div className="flex justify-between pt-1 text-lg font-extrabold">
              <span>Итого</span>
              <span>{formatSom(total)}</span>
            </div>
          </div>
          <Button asChild size="md">
            <Link href={routes.checkout(shop.slug)}>Оформить заказ</Link>
          </Button>
        </StickyBar>
      }
    >
      <div className="divide-y divide-line-soft">
        {relevant.map((it) => (
          <div key={it.key} className="flex gap-3.5 p-4">
            <Tint tint={it.tint} className="h-[90px] w-[72px] flex-none rounded-xl" />
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-2">
                <div className="text-[15px] font-semibold leading-tight">{it.name}</div>
                <button
                  onClick={() => remove(it.key)}
                  aria-label="Удалить"
                  className="text-ink-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {(it.size || it.color) && (
                <div className="mt-1 text-[13px] text-ink-500">
                  {[it.size && `Размер ${it.size}`, it.color].filter(Boolean).join(" · ")}
                </div>
              )}
              <div className="mt-2.5 flex items-center justify-between">
                <div className="text-base font-bold">{formatSom(it.price * it.qty)}</div>
                <QtyStepper
                  size="sm"
                  value={it.qty}
                  min={1}
                  onChange={(n) => setQty(it.key, n)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}
