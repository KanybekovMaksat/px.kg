import type { Master, Service, ServicePackage } from "./types";

export const SERVICES: Service[] = [
  { id: "mani-cover", shop: "ayana", name: "Маникюр с покрытием", durationMin: 90, price: 1500, group: "Маникюр" },
  { id: "mani-classic", shop: "ayana", name: "Классический маникюр", durationMin: 60, price: 900, group: "Маникюр" },
  { id: "mani-design", shop: "ayana", name: "Маникюр + дизайн", durationMin: 120, price: 2200, group: "Маникюр" },
  { id: "brows", shop: "ayana", name: "Брови: коррекция + окрашивание", durationMin: 45, price: 1200, group: "Брови" },
  { id: "makeup-day", shop: "ayana", name: "Макияж дневной", durationMin: 60, price: 2500, group: "Макияж" },
];

export const MASTERS: Master[] = [
  {
    id: "aynura",
    shop: "ayana",
    name: "Айнура",
    role: "Мастер маникюра · 6 лет",
    tint: "#fce7f3",
    nearest: "Сегодня 14:00",
    soon: true,
  },
  {
    id: "zhanna",
    shop: "ayana",
    name: "Жанна",
    role: "Бровист · 4 года",
    tint: "#e0e7ff",
    nearest: "Завтра 11:00",
    soon: false,
  },
  {
    id: "aisha",
    shop: "ayana",
    name: "Аиша",
    role: "Визажист · 5 лет",
    tint: "#faf5ff",
    nearest: "23 авг 16:00",
    soon: false,
  },
];

export const PACKAGES: ServicePackage[] = [
  {
    id: "razbor",
    shop: "bekzat",
    name: "Разбор питания",
    price: 3500,
    mode: "Онлайн",
    dur: "60 мин",
    desc: "Разберём рацион, анализы и цели. Уйдёте с планом на две недели.",
  },
  {
    id: "express",
    shop: "bekzat",
    name: "Экспресс-консультация",
    price: 2000,
    mode: "Онлайн",
    dur: "30 мин",
    desc: "Быстрый вопрос по питанию или добавкам — без полного разбора.",
  },
  {
    id: "vedenie",
    shop: "bekzat",
    name: "Ведение, месяц",
    price: 12000,
    mode: "Онлайн",
    dur: "4 недели",
    desc: "Личное сопровождение: план, корректировки и связь в течение месяца.",
  },
];

export function servicesByShop(slug: string): Service[] {
  return SERVICES.filter((s) => s.shop === slug);
}
export function mastersByShop(slug: string): Master[] {
  return MASTERS.filter((m) => m.shop === slug);
}
export function packagesByShop(slug: string): ServicePackage[] {
  return PACKAGES.filter((p) => p.shop === slug);
}
export function getService(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}
export function getPackage(id: string): ServicePackage | undefined {
  return PACKAGES.find((p) => p.id === id);
}
