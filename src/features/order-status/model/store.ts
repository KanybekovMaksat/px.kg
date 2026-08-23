"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { OrderStatus } from "@/entities/order";

interface OrderStatusState {
  /** Overrides keyed by order number; falls back to the mock status. */
  overrides: Record<number, OrderStatus>;
  setStatus: (num: number, status: OrderStatus) => void;
  reset: (num: number) => void;
}

export const useOrderStatus = create<OrderStatusState>()(
  persist(
    (set) => ({
      overrides: {},
      setStatus: (num, status) =>
        set((s) => ({ overrides: { ...s.overrides, [num]: status } })),
      reset: (num) =>
        set((s) => {
          const next = { ...s.overrides };
          delete next[num];
          return { overrides: next };
        }),
    }),
    { name: "px-order-status", storage: createJSONStorage(() => localStorage) },
  ),
);

/** Linear fulfilment pipeline for a goods order. */
export const STATUS_PIPELINE: OrderStatus[] = [
  "new",
  "confirmed",
  "assemble",
  "delivering",
  "done",
];

export interface StatusAction {
  to: OrderStatus;
  label: string;
  tone: "brand" | "danger" | "soft";
}

/** Context actions offered on the order card for a given current status. */
export function actionsFor(status: OrderStatus): StatusAction[] {
  switch (status) {
    case "new":
      return [
        { to: "confirmed", label: "Подтвердить", tone: "brand" },
        { to: "canceled", label: "Отклонить", tone: "danger" },
      ];
    case "confirmed":
      return [
        { to: "assemble", label: "В работу", tone: "brand" },
        { to: "canceled", label: "Отклонить", tone: "danger" },
      ];
    case "assemble":
      return [{ to: "delivering", label: "Передать в доставку", tone: "brand" }];
    case "delivering":
      return [{ to: "done", label: "Заказ выполнен", tone: "brand" }];
    case "done":
    case "canceled":
      return [{ to: "confirmed", label: "Вернуть в работу", tone: "soft" }];
    default:
      return [];
  }
}
