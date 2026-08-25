"use client";

import * as React from "react";
import { useState } from "react";
import { routes } from "@/shared/config/routes";
import { Screen } from "@/shared/ui/screen";
import { Pill } from "@/shared/ui/pill";
import { type Shop } from "@/entities/shop";
import {
  ProductCard,
  categoriesForShop,
  productsByShop,
  type Product,
  type ShopCategory,
} from "@/entities/product";
import { ShopHero, ShopInfoCard } from "@/widgets/shop-hero";
import { CartBar } from "@/features/cart";

export function RetailStorefront({
  shop,
  items,
  categories: categoriesProp,
}: {
  shop: Shop;
  /** Real products from the backend; falls back to mock for demo shops. */
  items?: Product[];
  categories?: ShopCategory[];
}) {
  const categories = categoriesProp ?? categoriesForShop(shop.slug);
  const all = items ?? productsByShop(shop.slug);
  const [active, setActive] = useState("all");
  const visible = active === "all" ? all : all.filter((p) => p.category === active);

  return (
    <Screen bottom={<CartBar shop={shop.slug} />}>
      <ShopHero shop={shop} />

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3.5 pt-[18px]">
        {categories.map((c) => (
          <Pill key={c.id} active={active === c.id} onClick={() => setActive(c.id)}>
            {c.name}
          </Pill>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 px-4">
          {visible.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              href={routes.product(shop.slug, p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="px-4 py-14 text-center">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-[20px] bg-line-soft text-2xl text-ink-400">
            ▤
          </div>
          <div className="text-lg font-bold">В категории пока пусто</div>
          <div className="mt-2 text-[15px] leading-snug text-ink-500">
            Посмотрите другие категории — там ещё позиции.
          </div>
          <button
            onClick={() => setActive("all")}
            className="mt-4 inline-flex rounded-pill bg-brand px-5 py-3 text-[15px] font-semibold text-white"
          >
            Показать все
          </button>
        </div>
      )}

      <ShopInfoCard shop={shop} />
      <div className="h-6" />
    </Screen>
  );
}
