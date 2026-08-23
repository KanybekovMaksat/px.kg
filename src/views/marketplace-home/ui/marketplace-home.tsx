import * as React from "react";
import Link from "next/link";
import { routes } from "@/shared/config/routes";
import { Screen } from "@/shared/ui/screen";
import { Wordmark } from "@/shared/ui/logo";
import { SiteFooter } from "@/widgets/site-footer";

const CATEGORIES = [
  { name: "Одежда", glyph: "👕", tint: "#e8e2d9", slug: "tokshop" },
  { name: "Цветы", glyph: "✿", tint: "#fce7f3", slug: "aigul" },
  { name: "Красота", glyph: "✂", tint: "#ede9fe", slug: "ayana" },
  { name: "Эксперты", glyph: "◈", tint: "#e0e7ff", slug: "bekzat" },
];

/** Early / pre-launch marketplace home (prototype "s_hearly"). */
export function MarketplaceHome() {
  return (
    <Screen bodyClassName="bg-[#f8fafc]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3.5">
        <Wordmark />
        <div className="flex items-center gap-2">
          <span className="rounded-pill border border-line bg-white/70 px-3 py-1.5 text-xs font-semibold">
            RU
          </span>
          <Link
            href={routes.business}
            className="rounded-pill bg-ink px-3.5 py-2 text-[13px] font-semibold text-white"
          >
            Для бизнеса
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="px-5 pb-7 pt-6 text-center">
        <div className="inline-block rounded-pill bg-brand/[0.08] px-3.5 py-1.5 text-xs font-semibold text-brand">
          Запускаемся в Бишкеке
        </div>
        <h1 className="mt-4 text-[31px] font-extrabold leading-[1.1] tracking-[-0.03em]">
          Витрины
          <br />
          кыргызских
          <br />
          магазинов
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
          Каталог, цены и наличие — на своём адресе, заказ в WhatsApp.
        </p>
      </div>

      {/* Category tiles */}
      <div className="px-4">
        <div className="grid grid-cols-2 gap-2.5">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              href={routes.shop(c.slug)}
              className="flex min-h-[124px] flex-col justify-between rounded-[20px] border border-line bg-white p-4 transition-colors hover:border-brand"
            >
              <div
                className="grid h-12 w-12 place-items-center rounded-[14px] text-[22px]"
                style={{ background: c.tint }}
              >
                {c.glyph}
              </div>
              <div className="text-[15px] font-bold leading-tight">{c.name}</div>
            </Link>
          ))}
        </div>

        {/* Launch CTA card */}
        <div className="mt-3.5 rounded-[22px] border border-line bg-white p-5">
          <div className="text-[19px] font-extrabold leading-snug tracking-[-0.02em]">
            Мы только запускаемся — станьте одним из первых
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
            Соберите витрину за 10 минут и получите короткий адрес вида имя.px.kg.
          </p>
          <Link
            href={routes.create}
            className="mt-4 grid h-[52px] place-items-center rounded-2xl bg-brand text-base font-semibold text-white hover:bg-brand-hover"
          >
            Создать витрину
          </Link>
          <div className="mt-2.5 text-center text-xs text-ink-400">
            14 дней бесплатно, без карты
          </div>
        </div>
      </div>

      <SiteFooter />
    </Screen>
  );
}
