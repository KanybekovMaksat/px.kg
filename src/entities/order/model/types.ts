export type OrderStatus =
  | "new"
  | "confirmed"
  | "assemble"
  | "delivering"
  | "done"
  | "canceled";

export interface Order {
  num: number;
  status: OrderStatus;
  date: string;
  client: string;
  items: string;
  sum: number;
  phone: string;
}

export interface OrderFilter {
  id: OrderStatus | "all";
  name: string;
}
