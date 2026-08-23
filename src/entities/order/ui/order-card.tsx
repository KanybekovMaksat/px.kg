import * as React from "react";
import { Phone } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { formatSom } from "@/shared/lib/format";
import { ORDER_STATUS } from "../model/mock";
import type { Order } from "../model/types";

/** Order card for the merchant "Заказы" list. */
export function OrderCard({
  order,
  onCall,
}: {
  order: Order;
  onCall?: () => void;
}) {
  const st = ORDER_STATUS[order.status];
  return (
    <div className="rounded-[20px] border border-line bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="text-base font-bold">№{order.num}</div>
        <Badge tone={st.tone}>{st.label}</Badge>
      </div>
      <div className="mt-1 text-xs text-ink-400">{order.date}</div>
      <div className="mt-2.5 text-[15px] font-semibold">{order.client}</div>
      <div className="mt-1.5 text-sm leading-relaxed text-ink-600">{order.items}</div>
      <div className="mt-3.5 flex items-center justify-between">
        <div className="text-[17px] font-extrabold">{formatSom(order.sum)}</div>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex h-10 items-center gap-1.5 rounded-pill bg-line-soft px-3.5 text-sm font-semibold hover:bg-line"
          >
            <Phone className="h-4 w-4" /> {order.phone}
          </button>
          <button
            type="button"
            onClick={onCall}
            aria-label="Позвонить"
            className="grid h-10 w-10 place-items-center rounded-pill bg-success text-white"
          >
            <Phone className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
