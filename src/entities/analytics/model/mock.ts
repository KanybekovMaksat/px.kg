export interface StatCard {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
}

export interface ChartBar {
  dow: string;
  /** height 0..1 */
  value: number;
}

export interface ColdHotItem {
  name: string;
  tint: string;
  views: string;
}

export interface FinanceBar {
  work: number; // 0..1
  conf: number; // 0..1
}

export interface FinanceTop {
  name: string;
  qty: string;
  sum: string;
  tint: string;
}

export interface FunnelStep {
  value: string;
  label: string;
  pct: string;
}

export const STATS: StatCard[] = [
  { label: "Просмотры витрины", value: "1 284", delta: "+18%", positive: true },
  { label: "Клики WhatsApp", value: "212", delta: "+9%", positive: true },
  { label: "Заказы", value: "37", delta: "−4%", positive: false },
];

export const VIEWS_CHART: ChartBar[] = [
  { dow: "Пн", value: 0.45 },
  { dow: "Вт", value: 0.62 },
  { dow: "Ср", value: 0.5 },
  { dow: "Чт", value: 0.78 },
  { dow: "Пт", value: 0.94 },
  { dow: "Сб", value: 1 },
  { dow: "Вс", value: 0.7 },
];

export const COLD_ITEMS: ColdHotItem[] = [
  { name: "Шары «С днём рождения»", tint: "#e0f2fe", views: "6" },
  { name: "Сухоцветы, композиция", tint: "#fef3c7", views: "11" },
  { name: "Роза поштучно", tint: "#ffe4e6", views: "18" },
];

export const HOT_ITEMS: ColdHotItem[] = [
  { name: "Худи оверсайз, молочный", tint: "#e8e2d9", views: "512" },
  { name: "Букет «Пионы 15»", tint: "#fce7f3", views: "214" },
  { name: "Джинсы mom, синие", tint: "#dbe3ea", views: "196" },
];

// ——— Finance ———
export const FINANCE_SUMMARY = {
  confirmed: 184300,
  confirmedOrders: 51,
  inWork: 42700,
  inWorkOrders: 23,
  avgCheck: 3614,
  confirmedDelta: "1.7% ▲",
  avgDelta: "4.2% ▼",
};

export const FINANCE_BARS: FinanceBar[] = [
  { work: 0.2, conf: 0.35 },
  { work: 0.15, conf: 0.45 },
  { work: 0.25, conf: 0.3 },
  { work: 0.3, conf: 0.5 },
  { work: 0.2, conf: 0.6 },
  { work: 0.35, conf: 0.4 },
  { work: 0.28, conf: 0.72 },
  { work: 0.22, conf: 0.55 },
  { work: 0.3, conf: 0.48 },
  { work: 0.18, conf: 0.66 },
  { work: 0.4, conf: 0.52 },
  { work: 0.26, conf: 0.7 },
  { work: 0.34, conf: 0.85 },
  { work: 0.3, conf: 0.6 },
];

export const FINANCE_TOP: FinanceTop[] = [
  { name: "Букет «Пионы 15»", qty: "23 шт", sum: "103 500", tint: "#fce7f3" },
  { name: "Композиция в коробке", qty: "18 шт", sum: "57 600", tint: "#ffe4e6" },
  { name: "Гортензия в вазе", qty: "9 шт", sum: "48 600", tint: "#e0e7ff" },
  { name: "Тюльпаны 25 шт", qty: "12 шт", sum: "31 200", tint: "#fee2e2" },
  { name: "Клубника в шоколаде", qty: "14 шт", sum: "26 600", tint: "#fecdd3" },
];

export const FUNNEL: FunnelStep[] = [
  { value: "12 480", label: "Просмотры витрины", pct: "100%" },
  { value: "3 140", label: "Открыли карточку", pct: "25%" },
  { value: "372", label: "Добавили в корзину", pct: "12%" },
  { value: "74", label: "Оформили заказ", pct: "20%" },
];
