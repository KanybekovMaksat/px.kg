import type { BadgeProps } from "@/shared/ui/badge";
import type { Order, OrderFilter, OrderStatus } from "./types";

export const ORDER_STATUS: Record<
  OrderStatus,
  { label: string; tone: NonNullable<BadgeProps["tone"]> }
> = {
  new: { label: "Новый", tone: "new" },
  confirmed: { label: "Подтверждён", tone: "success" },
  assemble: { label: "Собрать", tone: "warnSoft" },
  delivering: { label: "В пути", tone: "brand" },
  done: { label: "Выполнен", tone: "neutral" },
  canceled: { label: "Отменён", tone: "danger" },
};

export const ORDER_FILTERS: OrderFilter[] = [
  { id: "all", name: "Все" },
  { id: "new", name: "Новые" },
  { id: "assemble", name: "Собрать" },
  { id: "delivering", name: "В пути" },
  { id: "done", name: "Выполнены" },
];

export function getOrder(num: number): Order | undefined {
  return ORDERS.find((o) => o.num === num);
}

export const ORDERS: Order[] = [
  {
    num: 1042,
    status: "new",
    date: "Сегодня, 12:40",
    client: "Айнура Т.",
    items: "Букет «Пионы 15» ×1, Композиция в коробке ×1",
    sum: 8000,
    phone: "555 12 34 56",
  },
  {
    num: 1041,
    status: "assemble",
    date: "Сегодня, 11:05",
    client: "Данияр К.",
    items: "Тюльпаны 25 шт ×2",
    sum: 5200,
    phone: "700 44 55 66",
  },
  {
    num: 1040,
    status: "delivering",
    date: "Сегодня, 09:50",
    client: "Гульмира С.",
    items: "Гортензия в вазе ×1, Роза поштучно ×5",
    sum: 6300,
    phone: "770 10 20 30",
  },
  {
    num: 1039,
    status: "confirmed",
    date: "Вчера, 18:20",
    client: "Эрлан Б.",
    items: "Клубника в шоколаде ×1",
    sum: 1900,
    phone: "555 90 80 70",
  },
  {
    num: 1038,
    status: "done",
    date: "Вчера, 14:10",
    client: "Нургиза А.",
    items: "Композиция в коробке ×2",
    sum: 6400,
    phone: "700 77 88 99",
  },
  {
    num: 1037,
    status: "done",
    date: "21 авг, 16:40",
    client: "Айгерим М.",
    items: "Букет «Пионы 15» ×1",
    sum: 4500,
    phone: "559 33 22 11",
  },
  {
    num: 1036,
    status: "canceled",
    date: "20 авг, 10:15",
    client: "Бакыт О.",
    items: "Сухоцветы, композиция ×1",
    sum: 2200,
    phone: "556 12 12 12",
  },
];
