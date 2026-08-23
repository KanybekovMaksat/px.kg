"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatSom } from "@/shared/lib/format";
import { nextDays, TIME_SLOTS_2H } from "@/shared/lib/dates";
import { useMounted } from "@/shared/lib/use-mounted";
import { Screen, StickyBar } from "@/shared/ui/screen";
import { TopBar } from "@/shared/ui/top-bar";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Label } from "@/shared/ui/label";
import { SectionLabel } from "@/shared/ui/misc";
import { type Shop } from "@/entities/shop";
import {
  useCart,
  cartTotal,
  cartCount,
  buildOrderMessage,
  whatsappLink,
} from "@/features/cart";
import { saveLastOrder, nextOrderNumber } from "@/features/checkout";

export function CheckoutView({ shop }: { shop: Shop }) {
  const router = useRouter();
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const activeShop = useCart((s) => s.shop);
  const clear = useCart((s) => s.clear);

  const relevant = mounted && activeShop === shop.slug ? items : [];
  const subtotal = cartTotal(relevant);
  const count = cartCount(relevant);
  const isFlowers = shop.slug === "aigul";
  const delivery = isFlowers ? 300 : 0;
  const total = subtotal + (count > 0 ? delivery : 0);

  const days = useMemo(() => nextDays(7), []);
  const [dateKey, setDateKey] = useState(days[0]?.key);
  const [slot, setSlot] = useState<string | undefined>();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");

  const phoneDigits = phone.replace(/\D/g, "");
  const phoneValid = phoneDigits.length >= 9;
  const canSubmit =
    count > 0 &&
    name.trim().length > 0 &&
    phoneValid &&
    (!isFlowers || Boolean(slot));

  if (mounted && count === 0) {
    router.replace(routes.cart(shop.slug));
    return null;
  }

  const selectedDay = days.find((d) => d.key === dateKey);

  const submit = () => {
    if (!canSubmit) return;
    const num = nextOrderNumber();
    const dateLabel = selectedDay ? selectedDay.label : undefined;
    const message = buildOrderMessage({
      shopName: shop.name,
      items: relevant,
      total,
      name,
      phone: `+996 ${phone.trim()}`,
      comment: [
        isFlowers && dateLabel ? `Доставка ${dateLabel}, ${slot}` : "",
        address ? `Адрес: ${address}` : "",
        comment,
      ]
        .filter(Boolean)
        .join(". "),
    });
    saveLastOrder({
      num,
      shopSlug: shop.slug,
      shopName: shop.name,
      lines: relevant.map((i) => ({
        name: i.name,
        qty: i.qty,
        price: i.price,
        size: i.size,
        color: i.color,
      })),
      subtotal,
      delivery,
      total,
      customer: name,
      date: dateLabel,
      slot,
      whatsapp: whatsappLink(shop.whatsapp, message),
    });
    // Open WhatsApp with the prepared order, then move to the confirmation.
    window.open(whatsappLink(shop.whatsapp, message), "_blank");
    clear();
    router.push(routes.success(shop.slug));
  };

  return (
    <Screen
      header={<TopBar title="Оформление" backHref={routes.cart(shop.slug)} />}
      bottom={
        <StickyBar>
          <Button
            variant="whatsapp"
            size="md"
            disabled={!canSubmit}
            onClick={submit}
          >
            Заказать в WhatsApp · {formatSom(total)}
          </Button>
        </StickyBar>
      }
    >
      <div className="p-4">
        <div className="rounded-2xl border border-line bg-[#fafafa] p-3.5 text-[13px] leading-relaxed text-ink-600">
          {count} позиций · {formatSom(total)}
          <br />
          Заказ уйдёт в WhatsApp продавцу — он подтвердит и договорится о доставке.
        </div>

        {isFlowers && (
          <div className="mt-5">
            <SectionLabel className="mb-2.5">Когда доставить</SectionLabel>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {days.map((d) => {
                const on = d.key === dateKey;
                return (
                  <button
                    key={d.key}
                    onClick={() => setDateKey(d.key)}
                    className={cn(
                      "w-[60px] flex-none rounded-[16px] py-2.5 text-center transition",
                      on
                        ? "bg-brand text-white"
                        : "border border-line bg-white text-ink",
                    )}
                  >
                    <div className="text-[11px] font-semibold opacity-70">{d.dow}</div>
                    <div className="mt-0.5 text-[19px] font-bold">{d.day}</div>
                  </button>
                );
              })}
            </div>
            <div className="mb-2 mt-4 text-[13px] font-semibold text-ink-600">
              Интервал
            </div>
            <div className="grid grid-cols-2 gap-2">
              {TIME_SLOTS_2H.map((t) => {
                const on = slot === t;
                return (
                  <button
                    key={t}
                    onClick={() => setSlot(t)}
                    className={cn(
                      "grid h-[50px] place-items-center rounded-[14px] text-[15px] font-semibold transition",
                      on
                        ? "bg-brand text-white"
                        : "border border-line bg-white text-ink",
                    )}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-4">
          <div>
            <Label htmlFor="ck-name">Имя получателя</Label>
            <Input
              id="ck-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Айнура"
            />
          </div>
          <div>
            <Label htmlFor="ck-phone">Телефон</Label>
            <div className="flex items-center gap-2">
              <span className="grid h-[54px] place-items-center rounded-2xl border border-line px-4 text-base font-medium text-ink-500">
                +996
              </span>
              <Input
                id="ck-phone"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="555 12 34 56"
                className={cn(!phoneValid && phone.length > 0 && "border-danger")}
              />
            </div>
            {!phoneValid && phone.length > 0 && (
              <div className="mt-1.5 text-[13px] text-danger">
                Номер короткий: нужно 9 цифр после +996
              </div>
            )}
          </div>
          {isFlowers && (
            <div>
              <Label htmlFor="ck-addr">Адрес</Label>
              <Input
                id="ck-addr"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Улица, дом, квартира"
              />
            </div>
          )}
          <div>
            <Label htmlFor="ck-comment">Комментарий</Label>
            <Textarea
              id="ck-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Например: заберу сама после 18:00"
            />
          </div>
        </div>
      </div>
    </Screen>
  );
}
