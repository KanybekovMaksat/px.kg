"use client";

import * as React from "react";
import { useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { Switch } from "@/shared/ui/switch";
import { SectionLabel } from "@/shared/ui/misc";
import { Tint } from "@/shared/ui/tint";
import { MASTERS } from "@/entities/service";

interface Day {
  dow: string;
  on: boolean;
  from: string;
  to: string;
}

const INITIAL: Day[] = [
  { dow: "Пн", on: true, from: "09:00", to: "22:00" },
  { dow: "Вт", on: true, from: "09:00", to: "22:00" },
  { dow: "Ср", on: true, from: "09:00", to: "22:00" },
  { dow: "Чт", on: true, from: "09:00", to: "22:00" },
  { dow: "Пт", on: true, from: "09:00", to: "22:00" },
  { dow: "Сб", on: true, from: "10:00", to: "20:00" },
  { dow: "Вс", on: false, from: "—", to: "—" },
];

export function CabinetSchedule() {
  const [week, setWeek] = useState(INITIAL);

  const toggle = (i: number) =>
    setWeek((w) => w.map((d, j) => (j === i ? { ...d, on: !d.on } : d)));

  return (
    <div className="px-4 pb-6 pt-3.5">
      <h1 className="mb-4 text-[22px] font-extrabold tracking-[-0.02em]">Расписание</h1>

      <SectionLabel className="mb-2.5">Рабочие часы</SectionLabel>
      <div className="overflow-hidden rounded-[18px] border border-line">
        {week.map((d, i) => (
          <div
            key={d.dow}
            className="flex items-center gap-3 border-b border-line-soft px-3.5 py-3 last:border-b-0"
          >
            <div
              className={cn(
                "w-11 text-[15px] font-semibold",
                d.on ? "text-ink" : "text-ink-400",
              )}
            >
              {d.dow}
            </div>
            <Switch checked={d.on} onCheckedChange={() => toggle(i)} />
            <div className="flex flex-1 justify-end gap-2">
              <span
                className={cn(
                  "rounded-[10px] px-3 py-2 text-[15px] font-semibold",
                  d.on ? "bg-line-soft text-ink" : "bg-line-soft/60 text-ink-300",
                )}
              >
                {d.from}
              </span>
              <span className="self-center text-ink-300">–</span>
              <span
                className={cn(
                  "rounded-[10px] px-3 py-2 text-[15px] font-semibold",
                  d.on ? "bg-line-soft text-ink" : "bg-line-soft/60 text-ink-300",
                )}
              >
                {d.to}
              </span>
            </div>
          </div>
        ))}
      </div>

      <SectionLabel className="mb-2.5 mt-6">Мастера / курьеры</SectionLabel>
      <div className="flex flex-col gap-2">
        {MASTERS.map((m) => (
          <div
            key={m.id}
            className="flex items-center gap-3 rounded-[16px] border border-line px-3.5 py-3"
          >
            <Tint tint={m.tint} className="h-11 w-11 flex-none rounded-full" />
            <div className="flex-1">
              <div className="text-[15px] font-semibold">{m.name}</div>
              <div className="mt-0.5 text-[13px] text-ink-500">{m.role}</div>
            </div>
            <button className="text-sm font-semibold text-brand">Услуги</button>
          </div>
        ))}
        <button className="rounded-[16px] border border-dashed border-line py-3.5 text-center text-[15px] font-medium text-ink-500">
          + Добавить мастера
        </button>
      </div>

      <div className="mt-6 rounded-[18px] bg-line-soft p-4">
        <div className="text-[15px] font-bold">Закрыть отдельные даты</div>
        <p className="mb-3 mt-1 text-[13px] leading-snug text-ink-500">
          Праздники, поездки — в эти дни запись недоступна.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-1.5 rounded-pill bg-white px-3 py-2 text-sm font-semibold">
            31 августа <X className="h-3.5 w-3.5" />
          </span>
          <span className="flex items-center gap-1 rounded-pill bg-white px-3 py-2 text-sm font-semibold text-brand">
            <Plus className="h-3.5 w-3.5" /> Дата
          </span>
        </div>
      </div>
    </div>
  );
}
