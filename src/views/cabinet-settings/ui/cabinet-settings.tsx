"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { SectionLabel } from "@/shared/ui/misc";
import { ShopAvatar, getShop } from "@/entities/shop";

const SHOP = getShop("aigul")!;

const ROWS = [
  { label: "Адрес витрины", value: "aigul.px.kg" },
  { label: "Название", value: "Aigul Flowers" },
  { label: "Описание", value: "Букеты и композиции…" },
  { label: "WhatsApp", value: "+996 555 12 34 56" },
  { label: "Instagram", value: "@aigul.flowers" },
  { label: "Категории", value: "5 категорий" },
  { label: "Способы входа", value: "Телефон, Google" },
];

const TEMPLATES = [
  { id: "soft", name: "Мягкий", radius: "16px", inner: "6px" },
  { id: "strict", name: "Строгий", radius: "2px", inner: "0px" },
  { id: "dense", name: "Плотный", radius: "10px", inner: "3px" },
];

const PALETTE = [
  "#155dfc",
  "#00a63e",
  "#7c3aed",
  "#e11d48",
  "#ea580c",
  "#0891b2",
  "#0a0a0a",
  "#be185d",
];

export function CabinetSettings() {
  const [tpl, setTpl] = useState("soft");
  const [accent, setAccent] = useState("#155dfc");

  return (
    <>
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line-soft bg-white px-4 pb-3 pt-3.5">
        <h1 className="text-[22px] font-extrabold tracking-[-0.02em]">Витрина</h1>
        <Link
          href={routes.shop("aigul")}
          className="rounded-pill bg-ink px-4 py-2.5 text-sm font-semibold text-white"
        >
          Посмотреть
        </Link>
      </div>

      <div className="px-4 pb-8 pt-4">
        {/* Live preview */}
        <div className="overflow-hidden rounded-[20px] border border-line">
          <div className="relative h-[74px]" style={{ background: SHOP.cover }}>
            <span className="absolute bottom-2.5 right-2.5 rounded-pill bg-white/85 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              Обложка
            </span>
          </div>
          <div className="px-3.5 pb-3.5">
            <ShopAvatar shop={SHOP} size={56} className="-mt-7" />
            <div className="mt-2 text-xs text-ink-400">
              Живое превью — так витрина выглядит сейчас
            </div>
          </div>
        </div>

        {/* Rows */}
        <div className="mt-[18px] flex flex-col gap-px overflow-hidden rounded-[16px] bg-line-soft">
          {ROWS.map((r) => (
            <button
              key={r.label}
              className="flex items-center justify-between gap-3 bg-white px-4 py-[15px] text-left hover:bg-[#fafafa]"
            >
              <div className="text-[15px] font-medium">{r.label}</div>
              <div className="flex min-w-0 items-center gap-2 text-[15px] text-ink-500">
                <span className="truncate">{r.value}</span>
                <ChevronRight className="h-4 w-4 flex-none text-ink-300" />
              </div>
            </button>
          ))}
        </div>

        {/* Template */}
        <SectionLabel className="mb-2.5 mt-6">Шаблон</SectionLabel>
        <div className="flex gap-2.5">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTpl(t.id)}
              className={cn(
                "flex-1 rounded-[16px] border-2 bg-white p-2.5 transition",
                tpl === t.id ? "border-brand" : "border-line",
              )}
            >
              <div
                className="grid h-14 grid-cols-2 gap-1 bg-line-soft p-1.5"
                style={{ borderRadius: t.radius }}
              >
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="bg-white" style={{ borderRadius: t.inner }} />
                ))}
              </div>
              <div
                className={cn(
                  "mt-2 text-center text-[13px] font-semibold",
                  tpl === t.id ? "text-brand" : "text-ink",
                )}
              >
                {t.name}
              </div>
            </button>
          ))}
        </div>

        {/* Accent */}
        <SectionLabel className="mb-2.5 mt-6">Акцентный цвет</SectionLabel>
        <div className="flex flex-wrap gap-2.5">
          {PALETTE.map((c) => (
            <button
              key={c}
              onClick={() => setAccent(c)}
              aria-label={c}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full p-[3px] ring-2 transition",
                accent === c ? "ring-brand" : "ring-transparent",
              )}
            >
              <span className="h-full w-full rounded-full" style={{ background: c }} />
            </button>
          ))}
        </div>

        {/* Tariff link */}
        <Link
          href={routes.cabinetTariff}
          className="mt-6 flex items-center justify-between rounded-[18px] border border-warn-line bg-warn-soft px-4 py-4"
        >
          <div>
            <div className="text-[15px] font-bold text-warn-ink">Тариф · Триал</div>
            <div className="mt-0.5 text-[13px] text-warn-ink/80">Осталось 3 дня</div>
          </div>
          <ChevronRight className="h-4 w-4 text-warn-ink" />
        </Link>
      </div>
    </>
  );
}
