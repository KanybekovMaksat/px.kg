"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { GripVertical, Plus, Search } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatSom } from "@/shared/lib/format";
import { Switch } from "@/shared/ui/switch";
import { Tint } from "@/shared/ui/tint";
import {
  categoriesForShop,
  productsByShop,
  type Product,
} from "@/entities/product";

const SHOP = "aigul";

export function CabinetCatalog() {
  const categories = categoriesForShop(SHOP);
  const products = productsByShop(SHOP);
  const [active, setActive] = useState("all");
  const [stock, setStock] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(products.map((p) => [p.id, p.inStock])),
  );
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) => {
    const inCat = active === "all" || p.category === active;
    const inQuery = p.name.toLowerCase().includes(query.toLowerCase());
    return inCat && inQuery;
  });

  return (
    <>
      {/* Sticky header */}
      <div className="sticky top-0 z-20 border-b border-line-soft bg-white px-4 pb-3 pt-3.5">
        <div className="flex items-center justify-between">
          <h1 className="text-[22px] font-extrabold tracking-[-0.02em]">Каталог</h1>
          <button className="text-sm font-semibold text-brand">Порядок</button>
        </div>
        <div className="mt-3 flex h-[46px] items-center gap-2.5 rounded-[14px] bg-line-soft px-3.5">
          <Search className="h-[18px] w-[18px] text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по каталогу"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink-400"
          />
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "flex-none rounded-pill px-3.5 py-2 text-[13px] font-semibold transition",
                active === c.id
                  ? "bg-ink text-white"
                  : "border border-line bg-white text-ink",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div className="pb-28">
        {filtered.map((p) => (
          <CatalogRow
            key={p.id}
            product={p}
            inStock={stock[p.id]}
            onToggle={(v) => setStock((s) => ({ ...s, [p.id]: v }))}
          />
        ))}
        <div className="px-4 py-3.5 text-xs leading-relaxed text-ink-400">
          Переключатель наличия работает прямо из списка. Тап по строке — открыть
          карточку товара.
        </div>
      </div>

      {/* FAB */}
      <div className="pointer-events-none sticky bottom-4 z-30 flex justify-end px-4">
        <Link
          href={routes.cabinetNewProduct}
          className="pointer-events-auto flex h-14 items-center gap-2 rounded-[18px] bg-brand px-5 text-base font-semibold text-white shadow-fab"
        >
          <Plus className="h-5 w-5" /> Добавить
        </Link>
      </div>
    </>
  );
}

function CatalogRow({
  product,
  inStock,
  onToggle,
}: {
  product: Product;
  inStock: boolean;
  onToggle: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line-soft px-4 py-3">
      <GripVertical className="h-4 w-4 flex-none cursor-grab text-ink-300" />
      <Tint tint={product.tint} className="h-16 w-[52px] flex-none rounded-[10px]" />
      <div className="min-w-0 flex-1">
        <div
          className={cn(
            "truncate text-[15px] font-semibold leading-tight",
            !inStock && "text-ink-400",
          )}
        >
          {product.name}
        </div>
        <div className="mt-0.5 text-sm text-ink-500">{formatSom(product.price)}</div>
      </div>
      <div className="flex flex-none flex-col items-center gap-1">
        <Switch checked={inStock} onCheckedChange={onToggle} />
        <span
          className={cn(
            "text-[10px] font-semibold",
            inStock ? "text-success" : "text-ink-400",
          )}
        >
          {inStock ? "В наличии" : "Скрыт"}
        </span>
      </div>
    </div>
  );
}
