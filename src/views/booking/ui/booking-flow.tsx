"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatSom } from "@/shared/lib/format";
import { nextDays } from "@/shared/lib/dates";
import { Screen, StickyBar } from "@/shared/ui/screen";
import { TopBar } from "@/shared/ui/top-bar";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Label } from "@/shared/ui/label";
import { Tint } from "@/shared/ui/tint";
import { type Shop } from "@/entities/shop";
import { mastersByShop, type Master } from "@/entities/service";

export interface BookingItem {
  title: string;
  sub: string; // "Онлайн · 60 мин · 3 500 сом" or "90 мин"
  price: number;
  durationLabel: string;
}

const SLOTS = ["10:00", "11:30", "13:00", "14:00", "15:30", "16:00", "17:30", "19:00"];
const BUSY = new Set(["13:00", "16:00"]);

export function BookingFlow({
  shop,
  item,
  withMaster,
}: {
  shop: Shop;
  item: BookingItem;
  withMaster: boolean;
}) {
  const router = useRouter();
  const masters = mastersByShop(shop.slug);
  const days = useMemo(() => nextDays(14), []);

  const [step, setStep] = useState<"master" | "when" | "form" | "done">(
    withMaster ? "master" : "when",
  );
  const [master, setMaster] = useState<Master | null>(null);
  const [dateKey, setDateKey] = useState(days[0]?.key);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const selectedDay = days.find((d) => d.key === dateKey);
  const dateLabel = selectedDay ? `${selectedDay.day} ${selectedDay.month}` : "";
  const phoneValid = phone.replace(/\D/g, "").length >= 9;

  // ——— Master selection ———
  if (step === "master") {
    return (
      <Screen
        header={
          <TopBar
            title="Выберите мастера"
            subtitle={`${item.title} · ${item.durationLabel}`}
            backHref={routes.shop(shop.slug)}
          />
        }
      >
        <div className="flex flex-col gap-2.5 p-4">
          {masters.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMaster(m);
                setStep("when");
              }}
              className="flex items-center gap-3.5 rounded-[18px] border border-line p-3.5 text-left transition hover:border-brand"
            >
              <Tint tint={m.tint} className="h-[60px] w-[60px] flex-none rounded-full" />
              <div className="flex-1">
                <div className="text-base font-bold">{m.name}</div>
                <div className="mt-0.5 text-[13px] text-ink-500">{m.role}</div>
                <div
                  className={cn(
                    "mt-1.5 text-[13px] font-semibold",
                    m.soon ? "text-success" : "text-ink-500",
                  )}
                >
                  {m.nearest}
                </div>
              </div>
            </button>
          ))}
          <button
            onClick={() => {
              setMaster(null);
              setStep("when");
            }}
            className="rounded-[18px] border border-dashed border-line py-[18px] text-center text-[15px] font-medium text-ink-500"
          >
            Любой свободный мастер
          </button>
        </div>
      </Screen>
    );
  }

  // ——— Date & time ———
  if (step === "when") {
    return (
      <Screen
        header={
          <TopBar
            title="Дата и время"
            subtitle={`${master ? master.name + " · " : ""}${item.title}`}
            onBack={() => setStep(withMaster ? "master" : "when")}
            backHref={withMaster ? undefined : routes.shop(shop.slug)}
          />
        }
        bottom={
          <StickyBar>
            <Button
              size="md"
              disabled={!time}
              onClick={() => setStep("form")}
            >
              {time ? `Продолжить · ${dateLabel}, ${time}` : "Выберите время"}
            </Button>
          </StickyBar>
        }
      >
        <div className="p-4">
          <div className="mb-2.5 text-[13px] font-semibold text-ink-600">Выберите день</div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {days.map((d) => {
              const on = d.key === dateKey;
              return (
                <button
                  key={d.key}
                  onClick={() => {
                    setDateKey(d.key);
                    setTime(null);
                  }}
                  className={cn(
                    "w-[62px] flex-none rounded-[16px] border py-2.5 text-center transition",
                    on ? "border-brand bg-brand text-white" : "border-line bg-white",
                  )}
                >
                  <div className="text-[11px] uppercase opacity-70">{d.dow}</div>
                  <div className="mt-0.5 text-[20px] font-bold leading-tight">{d.day}</div>
                  <div className="text-[10px] opacity-70">{d.month}</div>
                </button>
              );
            })}
          </div>

          <div className="mb-3 mt-6 flex items-baseline justify-between">
            <div className="text-[15px] font-bold">Свободное время</div>
            <div className="text-xs text-ink-500">время бишкекское</div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {SLOTS.map((t) => {
              const busy = BUSY.has(t);
              const on = time === t;
              return (
                <button
                  key={t}
                  disabled={busy}
                  onClick={() => setTime(t)}
                  className={cn(
                    "grid h-12 place-items-center rounded-[14px] border text-[15px] font-semibold transition",
                    busy && "cursor-not-allowed border-line bg-line-soft text-ink-300",
                    !busy && !on && "border-line bg-white text-ink",
                    on && "border-brand bg-brand text-white",
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-3.5 text-xs text-ink-500">
            <Legend swatch="border border-line">свободно</Legend>
            <Legend swatch="bg-line-soft">занято</Legend>
            <Legend swatch="bg-brand">выбрано</Legend>
          </div>
        </div>
      </Screen>
    );
  }

  // ——— Contact form ———
  if (step === "form") {
    return (
      <Screen
        header={<TopBar title="Ваши данные" onBack={() => setStep("when")} />}
        bottom={
          <StickyBar>
            <Button
              size="md"
              disabled={!name.trim() || !phoneValid}
              onClick={() => setStep("done")}
            >
              Записаться
            </Button>
          </StickyBar>
        }
      >
        <div className="p-4">
          <div className="rounded-2xl bg-line-soft p-4 text-sm leading-[1.7] text-ink-600">
            <div className="text-[15px] font-bold text-ink">{item.title}</div>
            {master ? `${master.name} · ` : ""}
            {dateLabel}, {time}
            <br />
            {formatSom(item.price)}
          </div>
          <div className="mt-4 flex flex-col gap-4">
            <div>
              <Label>Имя</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Аида" />
            </div>
            <div>
              <Label>Телефон</Label>
              <Input
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+996 …"
              />
            </div>
            <div>
              <Label>Комментарий</Label>
              <Textarea placeholder="Необязательно" />
            </div>
          </div>
        </div>
      </Screen>
    );
  }

  // ——— Confirmation ———
  return (
    <Screen>
      <div className="px-6 py-14 text-center">
        <div className="mx-auto mb-5 grid h-[72px] w-[72px] place-items-center rounded-full bg-brand text-white">
          <Check className="h-9 w-9" strokeWidth={2.5} />
        </div>
        <h1 className="text-[25px] font-extrabold tracking-[-0.02em]">Вы записаны</h1>
        <p className="mx-auto mt-3 max-w-[300px] text-[15px] leading-relaxed text-ink-500">
          {shop.name} напишет вам в WhatsApp накануне.
        </p>
        <div className="mt-6 rounded-[20px] border border-line p-5 text-left text-[15px] leading-[1.7] text-ink-600">
          <div className="text-[17px] font-bold text-ink">{item.title}</div>
          <div className="mt-2">
            {dateLabel}, {time}
            {master ? <br /> : null}
            {master ? `Мастер ${master.name}` : null}
            <br />
            {formatSom(item.price)}
          </div>
          <div className="my-3.5 h-px bg-line-soft" />
          {shop.address}
        </div>
        <Button variant="soft" size="md" className="mt-4">
          Добавить в календарь
        </Button>
        <button
          onClick={() => router.push(routes.shop(shop.slug))}
          className="mt-3.5 text-[15px] font-medium text-ink-500"
        >
          Вернуться в витрину
        </button>
      </div>
    </Screen>
  );
}

function Legend({ swatch, children }: { swatch: string; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn("h-3 w-3 rounded", swatch)} />
      {children}
    </span>
  );
}
