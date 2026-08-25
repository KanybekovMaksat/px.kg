"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatSom } from "@/shared/lib/format";
import { Switch } from "@/shared/ui/switch";
import { Tint } from "@/shared/ui/tint";
import { Spinner } from "@/shared/ui/misc";
import { useMyShop } from "@/entities/shop";
import {
  listOwnedItems,
  listCategories,
  updateItem,
  type ApiItem,
  type ApiCategory,
} from "@/entities/product";

export function CabinetCatalog() {
  const shop = useMyShop((s) => s.shop);
  const [items, setItems] = useState<ApiItem[]>([]);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!shop) return;
    let alive = true;
    setLoading(true);
    Promise.all([listOwnedItems(shop.id), listCategories(shop.id)])
      .then(([its, cats]) => {
        if (!alive) return;
        setItems(its);
        setCategories(cats);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [shop]);

  const pills = [{ id: "all", name: "Все" }, ...categories.map((c) => ({ id: c.id, name: c.title }))];
  const filtered = items.filter((p) => {
    const inCat = active === "all" || p.categoryId === active;
    const inQuery = p.title.toLowerCase().includes(query.toLowerCase());
    return inCat && inQuery;
  });

  async function toggleStock(item: ApiItem, next: boolean) {
    setItems((list) => list.map((i) => (i.id === item.id ? { ...i, inStock: next } : i)));
    try {
      await updateItem(item.id, { inStock: next });
    } catch {
      // revert on failure
      setItems((list) => list.map((i) => (i.id === item.id ? { ...i, inStock: !next } : i)));
    }
  }

  return (
    <>
      <div className="sticky top-0 z-20 border-b border-line-soft bg-white px-4 pb-3 pt-3.5">
        <div className="flex items-center justify-between">
          <h1 className="text-[22px] font-extrabold tracking-[-0.02em]">Каталог</h1>
          {shop && (
            <a href={`https://${shop.username}.px.kg`} target="_blank" rel="noreferrer"
              className="text-sm font-semibold text-brand">
              {shop.username}.px.kg
            </a>
          )}
        </div>
        <div className="mt-3 flex h-[46px] items-center gap-2.5 rounded-[14px] bg-line-soft px-3.5">
          <Search className="h-[18px] w-[18px] text-ink-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по каталогу"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink-400" />
        </div>
        {pills.length > 1 && (
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
            {pills.map((c) => (
              <button key={c.id} onClick={() => setActive(c.id)}
                className={cn("flex-none rounded-pill px-3.5 py-2 text-[13px] font-semibold transition",
                  active === c.id ? "bg-ink text-white" : "border border-line bg-white text-ink")}>
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Spinner /></div>
      ) : filtered.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-[20px] bg-line-soft text-2xl text-ink-400">▤</div>
          <div className="text-lg font-bold">{items.length === 0 ? "Пока нет товаров" : "Ничего не найдено"}</div>
          <div className="mt-2 text-[15px] leading-snug text-ink-500">
            {items.length === 0 ? "Добавьте первый товар — он появится на витрине." : "Попробуйте другой запрос или категорию."}
          </div>
        </div>
      ) : (
        <div className="pb-28">
          {filtered.map((p) => (
            <CatalogRow key={p.id} item={p} onToggle={(v) => toggleStock(p, v)} />
          ))}
        </div>
      )}

      <div className="pointer-events-none sticky bottom-4 z-30 flex justify-end px-4">
        <Link href={routes.cabinetNewProduct}
          className="pointer-events-auto flex h-14 items-center gap-2 rounded-[18px] bg-brand px-5 text-base font-semibold text-white shadow-fab">
          <Plus className="h-5 w-5" /> Добавить
        </Link>
      </div>
    </>
  );
}

function CatalogRow({ item, onToggle }: { item: ApiItem; onToggle: (v: boolean) => void }) {
  const img = item.media?.[0]?.url;
  return (
    <div className="flex items-center gap-3 border-b border-line-soft px-4 py-3">
      <div className="h-16 w-[52px] flex-none overflow-hidden rounded-[10px]">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={item.title} className="h-full w-full object-cover" />
        ) : (
          <Tint tint="#eef1f5" className="h-full w-full" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className={cn("truncate text-[15px] font-semibold leading-tight", !item.inStock && "text-ink-400")}>
          {item.title}
        </div>
        <div className="mt-0.5 text-sm text-ink-500">
          {item.price != null ? formatSom(item.price) : "Цена по запросу"}
        </div>
      </div>
      <div className="flex flex-none flex-col items-center gap-1">
        <Switch checked={item.inStock} onCheckedChange={onToggle} />
        <span className={cn("text-[10px] font-semibold", item.inStock ? "text-success" : "text-ink-400")}>
          {item.inStock ? "В наличии" : "Скрыт"}
        </span>
      </div>
    </div>
  );
}
