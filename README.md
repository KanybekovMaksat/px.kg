# px.kg — витрины кыргызских магазинов

Mobile-first **PWA** that recreates the `px.kg` prototype: a marketplace, customer
storefronts (retail / clothing / beauty-services / expert), a full merchant cabinet,
and an onboarding flow — built with **Next.js (App Router) + TypeScript + Tailwind +
shadcn-style UI**, organised with **Feature-Sliced Design (FSD)**, and driven entirely
by **mock data**.

> The whole product is designed for a phone. On desktop the app is framed as a device
> so it always reads as a mobile experience.

## Стек

- **Next.js 14** (App Router, RSC) + **React 18** + **TypeScript**
- **Tailwind CSS 3** with design tokens from the prototype (Onest, `#155dfc`, hairline borders, pill UI)
- **shadcn-style UI kit** (Radix primitives + CVA) in `src/shared/ui`
- **Zustand** for the persisted cart
- **PWA**: web manifest, hand-rolled service worker, generated icons, offline page, install prompt
- **sharp** to generate the PNG app icons at build time

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm run start   # production (service worker active)
```

> The service worker only registers in a production build (`start`), so PWA
> install / offline behaviour is testable there. `npm run gen:icons` regenerates
> the app icons (also runs automatically before `dev`/`build`).

## Архитектура — Feature-Sliced Design

Next's router lives in `app/` (thin route files). All product code lives in `src/`,
split into FSD layers (each imports only from layers below it):

```
app/                     Next.js routes (thin — import a view)
src/
  app/                   app layer: providers (PWA register, install prompt), global styles
  views/                 pages layer: whole screens (renamed from "pages" to avoid the Next reserved word)
    marketplace-home, business-landing, storefront, product-detail, cart,
    checkout, order-success, booking, onboarding, login, search,
    cabinet-catalog | orders | analytics | finance | schedule | settings | tariff,
    product-editor
  widgets/               composite blocks: shop-hero, cabinet-nav, site-footer
  features/              user interactions: cart (+ WhatsApp order), checkout
  entities/              domain + mock data + entity UI: shop, product, service, order, analytics
  shared/                ui kit, lib (cn, format, dates), config (routes)
```

Path alias: `@/*` → `src/*`.

## Маршруты — порядок страниц

Порядок и группировка повторяют структуру прототипа (`px.kg Prototype.dc.html`,
сайдбар из 10 групп). Несколько экранов прототипа — это **состояния** одной
страницы (загрузка, пусто, ошибка, «плохие» данные), а не отдельные маршруты;
они отмечены как _состояние_.

### Публичная часть (без входа)

**1 · Знакомство**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 1–3 | `/business` | Лендинг — проблема · возможности · цены и CTA |
| 4 | `/` | Каталог px.kg |
| 5 | `/search` | Поиск по каталогу |

**2 · Вход**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 6–7 | `/login`, `/create` | Вход по номеру · SMS-код · Google |
| — | — | Пароль / восстановление / способы входа — _не реализовано_ |

**3 · Сборка витрины**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 12–18 | `/create` | Тип бизнеса → адрес → о бизнесе → наполнение → публикация (импорт свёрнут в «наполнение», выбор шаблона — в настройках витрины) |

**4 · Клиент находит витрину**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 21 | `/[shop]` | Витрина и каталог: `aigul` (цветы), `tokshop` (одежда), `ayana` (услуги), `bekzat` (эксперт) |
| — | `/[shop]` | Загрузка · поиск/фильтр · пусто · не найдена · подписка истекла — _состояние_ |
| — | `/offline` | Ошибка загрузки (fallback сервис-воркера) |

**5 · Заказ товара**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 22 | `/[shop]/p/[id]` | Карточка позиции (размеры, цвета, количество) |
| 26 | `/[shop]/cart` | Корзина _(+ пустая корзина — состояние)_ |
| 28–29 | `/[shop]/checkout` | Оформление · шаг 1 (когда) → шаг 2 (кому) |
| 31 | `/[shop]/success` | Заказ отправлен в WhatsApp |

**6 · Запись на услугу**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 33–40 | `/[shop]/book/[serviceId]` | Услуга → мастер → календарь и слоты → имя и телефон → запись создана |

**7 · Эксперт и заявка**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 41–42 | `/[shop]` (`bekzat`) | Витрина эксперта · заявка |

### Кабинет бизнеса (нижняя навигация)

Таб-бар в порядке прототипа: **Каталог · Заказы · Витрина · Аналитика · Расписание**.

**8 · Заказы и записи**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 43 | `/cabinet/orders` | Заказы (список по статусам) |
| 43.1 | `/cabinet/orders/[num]` | Карточка заказа |
| 44–45 | `/cabinet/schedule` | Записи · сегодня → детализация дня |

**9 · Каталог и витрина**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 46 | `/cabinet` | Каталог |
| 47 | `/cabinet/catalog/new` | Добавить позицию |
| 48–49 | `/cabinet/schedule` | Расписание · рабочие часы |
| 50 | `/cabinet/settings` | Настройки витрины |

**10 · Деньги и тариф**

| # | Route | Экран прототипа |
| --- | --- | --- |
| 51 | `/cabinet/analytics` | Аналитика (+ воронка, топ позиций) |
| 52 | `/cabinet/finance` | Финансы _(подтверждение суммы / пусто — состояние)_ |
| 57 | `/cabinet/tariff` | Тариф и лимиты |

## Моковые данные

Four demo shops with real catalogs, orders, analytics, finance and booking data live
in `src/entities/*/model/mock.ts`. The cart persists to `localStorage`; checkout
composes a ready WhatsApp order message (`wa.me`) and shows a confirmation.

## PWA

- `public/manifest.webmanifest` — standalone, ru, theme `#155dfc`, shortcuts, maskable icon
- `public/sw.js` — precache app shell, network-first navigations with `/offline`
  fallback, stale-while-revalidate assets
- `public/icons/*` — generated by `scripts/gen-icons.mjs` (192 / 512 / maskable / apple-touch)
- Install banner via `beforeinstallprompt` (`src/app/providers/install-prompt.tsx`)
