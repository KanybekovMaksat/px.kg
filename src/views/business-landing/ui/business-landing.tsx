"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Screen } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";
import { Wordmark } from "@/shared/ui/logo";
import { SiteFooter } from "@/widgets/site-footer";

const PAINS = [
  "Отправляете фото товаров в директ по сто раз в день",
  "Клиент спрашивает цену, которой уже нет",
  "Instagram — не витрина, там ничего не найти",
];

const VALUE = [
  {
    title: "Каталог, который живёт сам",
    desc: "Наличие переключается одним тапом, цена меняется на месте — клиент всегда видит актуальное.",
  },
  {
    title: "Заказ приходит собранным",
    desc: "Состав, размеры, имя и телефон — готовым сообщением в WhatsApp. Переписывать нечего.",
  },
  {
    title: "Запись без переписки",
    desc: "Клиент видит свободные окна и выбирает сам. Мастеру остаётся подтвердить.",
  },
];

const FEATURES = [
  { glyph: "▤", name: "Каталог", desc: "Категории, поиск, порядок" },
  { glyph: "◉", name: "Наличие", desc: "Тап — и товар скрыт" },
  { glyph: "✆", name: "Заказ в WhatsApp", desc: "Собранным сообщением" },
  { glyph: "◷", name: "Запись онлайн", desc: "Свободные окна" },
  { glyph: "▲", name: "Аналитика", desc: "Просмотры и деньги" },
  { glyph: "◎", name: "Свой адрес", desc: "имя.px.kg" },
  { glyph: "▦", name: "QR-код", desc: "Для визиток и витрины" },
  { glyph: "◈", name: "Импорт", desc: "Фото из Instagram" },
];

const TYPES = [
  {
    tab: "Одежда",
    title: "Одежда",
    desc: "Размеры и цвета, наличие по каждому размеру, корзина и заказ в WhatsApp.",
    meta: "tokshop.px.kg · 48 позиций",
    mark: "T",
    cover: "linear-gradient(135deg,#e8e2d9,#dbe3ea)",
    tints: ["#e8e2d9", "#dfe2ec"],
  },
  {
    tab: "Цветы",
    title: "Цветы",
    desc: "Каталог букетов, доставка на дату и время, открытка к заказу.",
    meta: "aigul.px.kg · 24 позиции",
    mark: "A",
    cover: "linear-gradient(135deg,#fbcfe8,#c7d2fe)",
    tints: ["#fce7f3", "#ffe4e6"],
  },
  {
    tab: "Красота",
    title: "Красота",
    desc: "Услуги с длительностью, запись на свободные окна к мастеру.",
    meta: "ayana.px.kg · запись онлайн",
    mark: "S",
    cover: "linear-gradient(135deg,#ede9fe,#fae8ff)",
    tints: ["#ede9fe", "#fae8ff"],
  },
  {
    tab: "Эксперты",
    title: "Эксперты",
    desc: "Пакеты консультаций, заявки и запись на онлайн-встречи.",
    meta: "bekzat.px.kg · консультации",
    mark: "Б",
    cover: "linear-gradient(135deg,#e0e7ff,#dbeafe)",
    tints: ["#e0e7ff", "#dbeafe"],
  },
];

const FAQ = [
  {
    q: "Нужен ли сайт или домен?",
    a: "Нет. Вы получаете короткий адрес вида имя.px.kg сразу после регистрации.",
  },
  {
    q: "Как приходят заказы?",
    a: "Готовым сообщением в ваш WhatsApp: состав, размеры, имя и телефон клиента.",
  },
  {
    q: "Платформа берёт комиссию с продаж?",
    a: "Нет. Только фиксированная подписка. Платежи проходят напрямую между вами и клиентом.",
  },
  {
    q: "Можно перенести товары из Instagram?",
    a: "Да, импорт подтянет фото и подписи — останется проставить цены.",
  },
  {
    q: "Что будет после триала?",
    a: "Витрина перейдёт в режим просмотра. Товары и заказы сохранятся, оплата включит всё обратно.",
  },
  {
    q: "Какие способы оплаты?",
    a: "MBank, O!Деньги, Элсом, Bakai и банковские карты.",
  },
];

export function BusinessLanding() {
  const [open, setOpen] = useState<number | null>(0);
  const [type, setType] = useState(0);
  const t = TYPES[type];

  return (
    <Screen bodyClassName="bg-[#f8fafc]">
      <div className="flex items-center justify-between px-4 py-3.5">
        <Wordmark />
        <Link
          href={routes.login}
          className="rounded-pill border border-line bg-white/75 px-3.5 py-2 text-[13px] font-semibold"
        >
          Войти
        </Link>
      </div>

      {/* Hero */}
      <div className="px-5 pt-4">
        <div className="inline-block rounded-pill border border-line bg-white/80 px-3.5 py-1.5 text-xs font-semibold">
          Для магазинов и мастеров Кыргызстана
        </div>
        <h1 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em]">
          Витрина вместо
          <br />
          <span className="inline-block rounded-xl border-2 border-brand px-2 text-brand">
            сотни фото
          </span>
          <br />в директе
        </h1>
        <p className="mt-3.5 text-[15px] leading-snug text-ink-600">
          Каталог с ценами и наличием на своём адресе. Заказ приходит в WhatsApp готовым
          сообщением.
        </p>
        <Button asChild size="md" className="mt-5 shadow-fab">
          <Link href={routes.create}>Попробовать бесплатно</Link>
        </Button>
        <div className="mt-2.5 text-center text-xs text-ink-400">14 дней, без карты</div>
      </div>

      {/* Phone mock */}
      <div className="px-10 pt-6">
        <div className="overflow-hidden rounded-[32px] border-[8px] border-ink bg-white shadow-[0_20px_40px_-20px_rgba(0,0,0,.3)]">
          <div className="h-16 bg-[linear-gradient(135deg,#e8e2d9,#dbe3ea)]" />
          <div className="px-2.5 pb-3">
            <div className="-mt-[18px] h-9 w-9 rounded-[11px] bg-white p-0.5">
              <div className="grid h-full w-full place-items-center rounded-[9px] bg-brand-soft text-xs font-extrabold text-brand">
                T
              </div>
            </div>
            <div className="mt-1.5 text-[13px] font-bold">Tokshop Arzan</div>
            <div className="text-[10px] text-ink-500">Одежда · Бишкек</div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div>
                <div className="aspect-[3/4] rounded-lg bg-[#e8e2d9]" />
                <div className="mt-1 text-[9px] font-bold">2 900 сом</div>
              </div>
              <div>
                <div className="aspect-[3/4] rounded-lg bg-[#dbe3ea]" />
                <div className="mt-1 text-[9px] font-bold">3 400 сом</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pains */}
      <div className="px-5 pt-8">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Знакомо?</h2>
        <div className="mt-3.5 flex flex-col gap-2.5">
          {PAINS.map((p) => (
            <div
              key={p}
              className="rounded-2xl border border-line bg-white p-3.5 text-[15px] leading-snug"
            >
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Value */}
      <div className="px-5 pt-8">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">
          Что делает платформа
        </h2>
        <div className="mt-3.5 flex flex-col gap-2.5">
          {VALUE.map((v) => (
            <div key={v.title} className="rounded-[18px] border border-line bg-white p-4">
              <div className="text-base font-bold">{v.title}</div>
              <p className="mt-1.5 text-sm leading-snug text-ink-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features grid */}
      <div className="px-5 pt-8">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Возможности</h2>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          {FEATURES.map((f) => (
            <div key={f.name} className="rounded-2xl border border-line bg-white p-3.5">
              <div className="grid h-9 w-9 place-items-center rounded-[11px] bg-brand-soft text-base text-brand">
                {f.glyph}
              </div>
              <div className="mt-2.5 text-sm font-bold leading-tight">{f.name}</div>
              <div className="mt-1 text-xs leading-snug text-ink-500">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* По типам бизнеса */}
      <div className="px-5 pt-8">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">
          По типам бизнеса
        </h2>
        <div className="no-scrollbar mt-3.5 flex gap-1.5 overflow-x-auto">
          {TYPES.map((it, i) => (
            <button
              key={it.tab}
              onClick={() => setType(i)}
              className={cn(
                "flex-none rounded-pill px-3.5 py-2 text-[13px] font-semibold transition",
                i === type
                  ? "bg-ink text-white"
                  : "border border-line bg-white text-ink",
              )}
            >
              {it.tab}
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-start gap-3.5">
          {/* Mini phone preview */}
          <div className="w-[132px] flex-none overflow-hidden rounded-[26px] border-[7px] border-ink bg-white">
            <div className="h-12" style={{ background: t.cover }} />
            <div className="px-2 pb-2.5">
              <div className="-mt-[15px] grid h-[30px] w-[30px] place-items-center rounded-[10px] border-2 border-white bg-brand-soft text-[11px] font-extrabold text-brand">
                {t.mark}
              </div>
              <div className="mt-1.5 text-[11px] font-bold">{t.title}</div>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {t.tints.map((tint, i) => (
                  <div
                    key={i}
                    className="aspect-[3/4] rounded-[7px]"
                    style={{ background: tint }}
                  />
                ))}
              </div>
            </div>
          </div>
          {/* Description */}
          <div className="flex-1 pt-1.5">
            <div className="text-base font-bold">{t.title}</div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{t.desc}</p>
            <div className="mt-2.5 text-[13px] text-ink-500">{t.meta}</div>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="px-5 pt-8">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Цены</h2>
        <div className="mt-3.5 flex flex-col gap-2.5">
          <div className="rounded-[20px] border border-line bg-white p-[18px]">
            <div className="text-[15px] font-bold">Месяц</div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <div className="text-[28px] font-extrabold tracking-[-0.02em]">490</div>
              <div className="text-sm text-ink-500">сом / мес</div>
            </div>
            <p className="mt-2 text-[13px] leading-snug text-ink-600">
              Все возможности, без ограничений по позициям.
            </p>
          </div>
          <div className="relative rounded-[20px] bg-ink p-[18px] text-white">
            <span className="absolute right-4 top-4 rounded-pill bg-success-soft px-2.5 py-1.5 text-[11px] font-bold text-success">
              −25%
            </span>
            <div className="text-[15px] font-bold">Год</div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <div className="text-[28px] font-extrabold tracking-[-0.02em]">4 400</div>
              <div className="text-sm text-white/60">сом / год</div>
            </div>
            <p className="mt-2 text-[13px] leading-snug text-white/70">
              Выгоднее на 1 480 сом. Оплата MBank, O!Деньги, Элсом.
            </p>
          </div>
        </div>
        <div className="mt-3 text-center text-[13px] text-ink-500">
          14 дней бесплатно, карта не нужна
        </div>
      </div>

      {/* FAQ */}
      <div className="px-5 pt-8">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Частые вопросы</h2>
        <div className="mt-3.5 overflow-hidden rounded-[18px] border border-line bg-white">
          {FAQ.map((f, i) => (
            <button
              key={f.q}
              onClick={() => setOpen(open === i ? null : i)}
              className="block w-full border-b border-line-soft p-4 text-left last:border-b-0"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-[15px] font-semibold leading-snug">{f.q}</div>
                {open === i ? (
                  <Minus className="mt-0.5 h-4 w-4 flex-none text-ink-400" />
                ) : (
                  <Plus className="mt-0.5 h-4 w-4 flex-none text-ink-400" />
                )}
              </div>
              {open === i && (
                <p className="mt-2 text-sm leading-snug text-ink-600">{f.a}</p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="px-5 pt-6">
        <div className="rounded-[22px] border border-line bg-white p-5 text-center">
          <div className="text-xl font-extrabold leading-tight tracking-[-0.02em]">
            Соберите витрину сегодня
          </div>
          <p className="mt-2 text-sm leading-snug text-ink-600">
            10 минут, 14 дней бесплатно, карта не нужна.
          </p>
          <Button asChild size="md" className="mt-4">
            <Link href={routes.create}>Начать бесплатно</Link>
          </Button>
        </div>
      </div>

      <SiteFooter />
    </Screen>
  );
}
