import * as React from "react";
import Link from "next/link";
import { routes } from "@/shared/config/routes";
import { Screen, StickyBar } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";
import { SectionLabel } from "@/shared/ui/misc";
import { formatSom } from "@/shared/lib/format";
import { type Shop } from "@/entities/shop";
import { packagesByShop } from "@/entities/service";

const CREDENTIALS = [
  "КГМА, диетология, 2017",
  "Сертификат ISSN Sports Nutrition",
  "420+ клиентов с 2018 года",
];

export function ExpertStorefront({ shop }: { shop: Shop }) {
  const packages = packagesByShop(shop.slug);

  return (
    <Screen
      bottom={
        <StickyBar>
          <Button asChild variant="dark" size="lg">
            <Link href={routes.book(shop.slug, packages[0]?.id ?? "razbor")}>
              Оставить заявку
            </Link>
          </Button>
        </StickyBar>
      }
    >
      <div className="h-[200px]" style={{ background: shop.cover }} />
      <div className="px-5">
        <div className="-mt-14 h-28 w-28 rounded-[28px] bg-white p-1 shadow-soft">
          <div
            className="h-full w-full rounded-[24px]"
            style={{ background: shop.avatarTint }}
          />
        </div>
        <h1 className="mt-4 text-[28px] font-extrabold leading-[1.1] tracking-[-0.025em]">
          {shop.name}
        </h1>
        <div className="mt-1.5 text-base font-semibold text-brand">
          Нутрициолог, спортивное питание
        </div>
        <p className="mt-3 text-[15px] leading-snug text-ink-600">
          Помогаю выстроить питание без запретов и подсчёта каждой калории. Работаю с
          клиентами из Бишкека и онлайн — восьмой год.
        </p>
        <div className="mt-4 flex flex-col gap-2.5">
          {CREDENTIALS.map((c) => (
            <div key={c} className="flex items-center gap-2.5 text-sm text-ink-700">
              <span className="text-brand">◈</span>
              {c}
            </div>
          ))}
        </div>

        <SectionLabel className="mb-3 mt-7">Пакеты</SectionLabel>
        <div className="flex flex-col gap-3 pb-4">
          {packages.map((p) => (
            <Link
              key={p.id}
              href={routes.book(shop.slug, p.id)}
              className="rounded-[20px] border border-line p-[18px] transition-colors hover:border-brand"
            >
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-lg font-bold leading-tight">{p.name}</div>
                <div className="flex-none text-[17px] font-extrabold">
                  {formatSom(p.price)}
                </div>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                <span className="rounded-pill bg-line-soft px-2.5 py-1.5 text-xs font-semibold">
                  {p.mode}
                </span>
                <span className="rounded-pill bg-line-soft px-2.5 py-1.5 text-xs font-semibold">
                  {p.dur}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-snug text-ink-500">{p.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </Screen>
  );
}
