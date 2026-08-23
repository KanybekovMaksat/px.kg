"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Image as ImageIcon, X } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { Screen, StickyBar } from "@/shared/ui/screen";
import { TopBar } from "@/shared/ui/top-bar";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";

const CATEGORIES = ["Букеты", "Композиции", "Шары", "Подарки"];

export function ProductEditor() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [desc, setDesc] = useState("");
  const [inStock, setInStock] = useState(true);

  const save = () => router.push(routes.cabinet);

  return (
    <Screen
      header={
        <TopBar
          title="Новая позиция"
          backHref={routes.cabinet}
          right={
            <span className="text-xs font-semibold text-success">
              Черновик сохранён
            </span>
          }
        />
      }
      bottom={
        <StickyBar>
          <Button size="md" onClick={save} disabled={!name || !price}>
            Сохранить
          </Button>
        </StickyBar>
      }
    >
      <div className="p-4">
        {/* Photo actions */}
        <div className="flex gap-2.5">
          <button className="flex h-[104px] flex-1 flex-col items-center justify-center gap-2 rounded-[18px] bg-brand text-[15px] font-semibold text-white">
            <Camera className="h-6 w-6" />
            Сделать фото
          </button>
          <button className="flex h-[104px] flex-1 flex-col items-center justify-center gap-2 rounded-[18px] bg-line-soft text-[15px] font-semibold">
            <ImageIcon className="h-6 w-6" />
            Из галереи
          </button>
        </div>

        {/* Photo tiles: uploaded / loading / error, matching the prototype */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#fce7f3]">
            <span className="absolute left-1.5 top-1.5 rounded-pill bg-ink/70 px-2 py-1 text-[10px] font-semibold text-white">
              Главное
            </span>
            <button className="absolute right-1.5 top-1.5 grid h-[22px] w-[22px] place-items-center rounded-full bg-ink/60 text-white">
              <X className="h-3 w-3" />
            </button>
          </div>
          <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-xl px-shim">
            <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-line border-t-brand" />
            <div className="absolute inset-x-1.5 bottom-1.5 h-1 rounded-full bg-line">
              <div className="h-full w-3/5 rounded-full bg-brand" />
            </div>
          </div>
          <div className="flex aspect-[3/4] flex-col items-center justify-center gap-1.5 rounded-xl border border-danger-line bg-danger-soft p-2 text-center">
            <div className="text-lg text-danger">!</div>
            <div className="text-[10px] font-semibold leading-tight text-danger">
              Файл больше 10 МБ
            </div>
            <button className="text-[10px] text-ink-500">Повторить</button>
          </div>
        </div>

        {/* Fields */}
        <div className="mt-6 flex flex-col gap-4">
          <div>
            <Label htmlFor="pe-name">Название</Label>
            <Input
              id="pe-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Букет «Пионы 15»"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <Label htmlFor="pe-price">Цена, сом</Label>
              <Input
                id="pe-price"
                inputMode="numeric"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="4 500"
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="pe-cat">Категория</Label>
              <select
                id="pe-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-[54px] w-full rounded-2xl border border-line bg-white px-4 text-base font-medium outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <Label htmlFor="pe-desc">Описание</Label>
            <Textarea
              id="pe-desc"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Необязательно"
            />
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-line px-4 py-3.5">
            <div>
              <div className="text-[15px] font-semibold">В наличии</div>
              <div className="mt-0.5 text-[13px] text-ink-500">Видно покупателям</div>
            </div>
            <Switch checked={inStock} onCheckedChange={setInStock} />
          </div>
        </div>
      </div>
    </Screen>
  );
}
