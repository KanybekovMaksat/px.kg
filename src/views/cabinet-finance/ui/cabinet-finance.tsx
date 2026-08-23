"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatNumber } from "@/shared/lib/format";
import { Segmented } from "@/shared/ui/segmented";
import { Tint } from "@/shared/ui/tint";
import {
  FINANCE_SUMMARY as F,
  FINANCE_BARS,
  FINANCE_TOP,
  FUNNEL,
} from "@/entities/analytics";

const PERIODS = ["30 дней", "7 дней", "Месяц", "Произвольный"];

export function CabinetFinance() {
  const router = useRouter();
  const [period, setPeriod] = useState("30 дней");

  return (
    <div className="px-4 pb-6 pt-3.5">
      <h1 className="text-xl font-bold">Аналитика</h1>

      <Segmented
        className="mt-3"
        value="finance"
        onChange={(v) => v === "showcase" && router.push(routes.cabinetAnalytics)}
        options={[
          { value: "showcase", label: "Витрина" },
          { value: "finance", label: "Финансы" },
        ]}
      />

      <div className="no-scrollbar mt-3.5 flex gap-1.5 overflow-x-auto">
        {PERIODS.map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={cn(
              "flex-none rounded-pill px-3.5 py-1.5 text-xs font-semibold transition",
              period === p ? "bg-ink text-white" : "border border-line bg-white text-ink",
            )}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-3.5 rounded-[18px] border border-line p-4">
        <div className="text-[13px] text-ink-500">Подтверждённая сумма</div>
        <div className="mt-1 flex items-baseline gap-2">
          <div className="text-[28px] font-extrabold tracking-[-0.02em]">
            {formatNumber(F.confirmed)}
          </div>
          <div className="text-sm text-ink-500">сом</div>
          <div className="text-xs font-semibold text-success">{F.confirmedDelta}</div>
        </div>
        <div className="mt-1 text-xs text-ink-400">
          по {F.confirmedOrders} заказам со статусом «выполнен»
        </div>
        <div className="my-3.5 h-px bg-line-soft" />
        <div className="flex gap-4">
          <div className="flex-1">
            <div className="text-xs text-ink-500">В работе</div>
            <div className="mt-0.5 text-[19px] font-bold">{formatNumber(F.inWork)}</div>
            <div className="text-[11px] text-ink-400">{F.inWorkOrders} заказа</div>
          </div>
          <div className="w-px bg-line-soft" />
          <div className="flex-1">
            <div className="text-xs text-ink-500">Средний чек</div>
            <div className="mt-0.5 text-[19px] font-bold">{formatNumber(F.avgCheck)}</div>
            <div className="text-[11px] text-danger">{F.avgDelta}</div>
          </div>
        </div>
      </div>

      {/* Bars */}
      <div className="mt-3 rounded-[18px] border border-line p-4">
        <div className="flex items-baseline justify-between">
          <div className="text-[15px] font-bold">По дням</div>
          <div className="flex gap-3 text-[11px] text-ink-500">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-brand" />
              подтверждено
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[#c7d2fe]" />в работе
            </span>
          </div>
        </div>
        <div className="mt-3.5 flex h-[132px] items-end gap-1">
          {FINANCE_BARS.map((b, i) => (
            <div
              key={i}
              className="flex h-full flex-1 flex-col justify-end gap-0.5"
            >
              <div
                className="rounded-t bg-[#c7d2fe]"
                style={{ height: `${b.work * 100}%` }}
              />
              <div
                className="rounded-b bg-brand"
                style={{ height: `${b.conf * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-ink-400">
          <span>9 авг</span>
          <span>15 авг</span>
          <span>22 авг</span>
        </div>
        <div className="mt-3 rounded-xl bg-line-soft px-3 py-2.5 text-xs text-ink-600">
          20 августа · 18 400 сом · 6 заказов
        </div>
      </div>

      {/* Top by money */}
      <div className="mt-3 rounded-[18px] border border-line p-4">
        <div className="flex items-baseline justify-between">
          <div className="text-[15px] font-bold">Топ по деньгам</div>
          <div className="text-xs text-brand">по сумме ▾</div>
        </div>
        <div className="mt-3 flex flex-col gap-2.5">
          {FINANCE_TOP.map((t) => (
            <div key={t.name} className="flex items-center gap-2.5">
              <Tint tint={t.tint} className="h-11 w-9 flex-none rounded-[9px]" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium leading-tight">{t.name}</div>
                <div className="mt-0.5 text-xs text-ink-400">{t.qty}</div>
              </div>
              <div className="whitespace-nowrap text-sm font-bold">{t.sum}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Funnel */}
      <div className="mt-3 rounded-[18px] border border-line p-4">
        <div className="text-[15px] font-bold">Воронка</div>
        <div className="mt-3 flex flex-col gap-2">
          {FUNNEL.map((f) => (
            <div key={f.label} className="flex items-baseline gap-2.5">
              <div className="w-16 text-[19px] font-extrabold tracking-[-0.02em]">
                {f.value}
              </div>
              <div className="flex-1 text-[13px] text-ink-600">{f.label}</div>
              <div className="text-xs font-semibold text-brand">{f.pct}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-snug text-ink-500">
          Между карточками и заказами теряется 88% — самое узкое место.
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-[18px] border border-line px-4 py-3.5">
        <div>
          <div className="text-sm font-semibold">Отменённые заказы</div>
          <div className="mt-0.5 text-xs text-ink-500">9 заказов · 31 200 сом</div>
        </div>
        <ChevronDown className="h-4 w-4 text-ink-400" />
      </div>

      <p className="mt-3.5 text-xs leading-snug text-ink-400">
        Суммы считаются по заказам, которые вы отметили выполненными. Платформа не
        проводит платежи и не знает о сделках вне WhatsApp.
      </p>
    </div>
  );
}
