"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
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
import { Spinner } from "@/shared/ui/misc";
import { uploadImage } from "@/shared/api/upload";
import { useMyShop } from "@/entities/shop";
import { createItem, createCategory, listCategories, type ApiCategory } from "@/entities/product";

export function ProductEditor() {
  const router = useRouter();
  const shop = useMyShop((s) => s.shop);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [inStock, setInStock] = useState(true);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [categoryId, setCategoryId] = useState<string>("");
  const [newCategory, setNewCategory] = useState("");

  const [photos, setPhotos] = useState<string[]>([]);
  const [uploading, setUploading] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!shop) return;
    listCategories(shop.id).then(setCategories).catch(() => {});
  }, [shop]);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    const list = Array.from(files);
    setUploading((n) => n + list.length);
    for (const file of list) {
      try {
        const { url } = await uploadImage(file);
        setPhotos((p) => [...p, url]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Не удалось загрузить фото");
      } finally {
        setUploading((n) => Math.max(0, n - 1));
      }
    }
  }

  async function save() {
    if (!shop || !name.trim()) return;
    setSaving(true);
    setError(null);
    try {
      let catId = categoryId || undefined;
      const newCat = newCategory.trim();
      if (newCat) {
        const created = await createCategory(shop.id, newCat);
        catId = created.id;
      }
      await createItem(shop.id, {
        title: name.trim(),
        price: price ? Number(price.replace(/\s/g, "")) : undefined,
        priceType: price ? "fixed" : "on_request",
        inStock,
        categoryId: catId,
        description: desc.trim() || undefined,
        media: photos.map((url) => ({ url })),
      });
      router.push(routes.cabinet);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось сохранить товар");
      setSaving(false);
    }
  }

  return (
    <Screen
      header={<TopBar title="Новая позиция" backHref={routes.cabinet} />}
      bottom={
        <StickyBar>
          <Button size="md" onClick={save} disabled={!name.trim() || saving || uploading > 0}>
            {saving ? "Сохраняем…" : uploading > 0 ? "Ждём фото…" : "Сохранить"}
          </Button>
        </StickyBar>
      }
    >
      <div className="p-4">
        <div className="flex gap-2.5">
          <button onClick={() => cameraRef.current?.click()}
            className="flex h-[104px] flex-1 flex-col items-center justify-center gap-2 rounded-[18px] bg-brand text-[15px] font-semibold text-white">
            <Camera className="h-6 w-6" /> Сделать фото
          </button>
          <button onClick={() => galleryRef.current?.click()}
            className="flex h-[104px] flex-1 flex-col items-center justify-center gap-2 rounded-[18px] bg-line-soft text-[15px] font-semibold">
            <ImageIcon className="h-6 w-6" /> Из галереи
          </button>
        </div>
        <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden
          onChange={(e) => { onFiles(e.target.files); e.target.value = ""; }} />
        <input ref={galleryRef} type="file" accept="image/*" multiple hidden
          onChange={(e) => { onFiles(e.target.files); e.target.value = ""; }} />

        {(photos.length > 0 || uploading > 0) && (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {photos.map((url, i) => (
              <div key={url} className="relative aspect-[3/4] overflow-hidden rounded-xl bg-line-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt="" className="h-full w-full object-cover" />
                {i === 0 && (
                  <span className="absolute left-1.5 top-1.5 rounded-pill bg-ink/70 px-2 py-1 text-[10px] font-semibold text-white">
                    Главное
                  </span>
                )}
                <button onClick={() => setPhotos((p) => p.filter((u) => u !== url))}
                  className="absolute right-1.5 top-1.5 grid h-[22px] w-[22px] place-items-center rounded-full bg-ink/60 text-white">
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            {Array.from({ length: uploading }).map((_, i) => (
              <div key={`up-${i}`} className="grid aspect-[3/4] place-items-center rounded-xl bg-line-soft">
                <Spinner />
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-4">
          <div>
            <Label htmlFor="pe-name">Название</Label>
            <Input id="pe-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Букет «Пионы 15»" />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <Label htmlFor="pe-price">Цена, сом</Label>
              <Input id="pe-price" inputMode="numeric" value={price}
                onChange={(e) => setPrice(e.target.value.replace(/[^\d\s]/g, ""))} placeholder="4500" />
            </div>
            <div className="flex-1">
              <Label htmlFor="pe-cat">Категория</Label>
              <select id="pe-cat" value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="h-[54px] w-full rounded-2xl border border-line bg-white px-4 text-base font-medium outline-none">
                <option value="">Без категории</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <Label htmlFor="pe-newcat">Новая категория</Label>
            <Input id="pe-newcat" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Например, Букеты (необязательно)" />
          </div>
          <div>
            <Label htmlFor="pe-desc">Описание</Label>
            <Textarea id="pe-desc" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Необязательно" />
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-line px-4 py-3.5">
            <div>
              <div className="text-[15px] font-semibold">В наличии</div>
              <div className="mt-0.5 text-[13px] text-ink-500">Видно покупателям</div>
            </div>
            <Switch checked={inStock} onCheckedChange={setInStock} />
          </div>
          {error && <p className="text-sm font-medium text-danger">{error}</p>}
        </div>
      </div>
    </Screen>
  );
}
