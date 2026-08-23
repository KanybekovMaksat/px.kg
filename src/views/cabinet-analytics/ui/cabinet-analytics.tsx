"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Segmented } from "@/shared/ui/segmented";
import { Tint } from "@/shared/ui/tint";
import {
  STATS,
  VIEWS_CHART,
  COLD_ITEMS,
  HOT_ITEMS,
  type ColdHotItem,
} from "@/entities/analytics";

export function CabinetAnalytics() {
  const router = useRouter();
  const [period, setPeriod] = useState("7");

  return (
    <div className="px-4 pb-6 pt-3.5">
      <h1 className="text-[22px] font-extrabold tracking-[-0.02em]">Аналитика</h1>

      <Segmented
        className="mt-3"
        value="showcase"
        onChange={(v) => v === "finance" && router.push(routes.cabinetFinance)}
        options={[
          { value: "showcase", label: "Витрина" },
          { value: "finance", label: "Финансы" },
        ]}
      />

      <div className="mt-3 flex gap-1.5">
        {[
          { id: "7", label: "7 дней" },
          { id: "30", label: "30 дней" },
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setPeriod(p.id)}
            className={cn(
              "grid h-10 flex-1 place-items-center rounded-xl text-sm font-semibold transition",
              period === p.id ? "bg-ink text-white" : "bg-line-soft text-ink",
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Stat cards */}
      <div className="mt-3 flex flex-col gap-2.5">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="flex items-center justify-between rounded-[18px] border border-line px-[18px] py-4"
          >
            <div>
              <div className="text-[13px] font-medium text-ink-500">{s.label}</div>
              <div className="mt-0.5 text-[34px] font-extrabold leading-none tracking-[-0.03em]">
                {s.value}
              </div>
            </div>
            <div
              className={cn(
                "text-sm font-bold",
                s.positive ? "text-success" : "text-danger",
              )}
            >
              {s.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Views chart */}
      <div className="mt-[18px] rounded-[18px] border border-line p-4">
        <div className="mb-3.5 text-[13px] font-semibold text-ink-500">
          Просмотры витрины
        </div>
        <div className="flex h-[104px] items-end gap-1.5">
          {VIEWS_CHART.map((c, i) => (
            <div
              key={c.dow}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              <div
                className="w-full rounded-t-md"
                style={{
                  height: `${c.value * 100}%`,
                  background: i === VIEWS_CHART.length - 2 ? "#155dfc" : "#c7d2fe",
                }}
              />
              <div className="text-[10px] font-semibold text-ink-400">{c.dow}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Cold */}
      <div className="pt-5">
        <div className="text-[15px] font-bold">Не смотрят</div>
        <p className="mb-3 mt-1 text-[13px] leading-snug text-ink-500">
          Эти позиции почти не открывают — смените фото или уберите из витрины.
        </p>
        <div className="flex flex-col gap-2">
          {COLD_ITEMS.map((c) => (
            <StatRow key={c.name} item={c} muted />
          ))}
        </div>

        <div className="mb-3 mt-[22px] text-[15px] font-bold">Топ-5 просмотров</div>
        <div className="flex flex-col gap-2">
          {HOT_ITEMS.map((c) => (
            <StatRow key={c.name} item={c} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatRow({ item, muted }: { item: ColdHotItem; muted?: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-[14px] border border-line px-3 py-2.5">
      <Tint tint={item.tint} className="h-12 w-10 flex-none rounded-lg" />
      <div className="flex-1 text-sm font-medium leading-tight">{item.name}</div>
      <div className={cn("text-sm font-bold", muted ? "text-ink-400" : "text-ink")}>
        {item.views}
      </div>
    </div>
  );
}
