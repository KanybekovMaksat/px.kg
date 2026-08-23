"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { formatSom } from "@/shared/lib/format";
import { Screen } from "@/shared/ui/screen";
import { TopBar } from "@/shared/ui/top-bar";
import { Tint } from "@/shared/ui/tint";
import { PRODUCTS } from "@/entities/product";
import { getShop } from "@/entities/shop";

export function SearchView() {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const results = useMemo(() => {
    if (!query) return [];
    return PRODUCTS.filter((p) => p.name.toLowerCase().includes(query)).slice(0, 20);
  }, [query]);

  return (
    <Screen
      header={
        <TopBar backHref={routes.home} border>
          <div className="flex h-11 flex-1 items-center gap-2 rounded-[14px] bg-line-soft px-3.5">
            <Search className="h-[18px] w-[18px] text-ink-400" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Худи, букет, маникюр…"
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink-400"
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="Очистить">
                <X className="h-4 w-4 text-ink-400" />
              </button>
            )}
          </div>
        </TopBar>
      }
    >
      <div className="p-4">
        {!query && (
          <div className="py-16 text-center text-[15px] text-ink-400">
            Введите название товара — поиск по всем витринам.
          </div>
        )}
        {query && results.length === 0 && (
          <div className="py-16 text-center text-[15px] text-ink-500">
            Ничего не нашлось по запросу «{q}».
          </div>
        )}
        {results.length > 0 && (
          <>
            <div className="mb-3 text-[13px] text-ink-500">
              {results.length} результатов
            </div>
            <div className="grid grid-cols-2 gap-3">
              {results.map((p) => {
                const shop = getShop(p.shop);
                return (
                  <Link key={p.id} href={routes.product(p.shop, p.id)}>
                    <Tint tint={p.tint} className="aspect-[3/4] rounded-2xl" />
                    <div className="mt-2 line-clamp-2 text-[14px] font-medium leading-tight">
                      {p.name}
                    </div>
                    <div className="mt-0.5 text-[15px] font-bold">
                      {formatSom(p.price)}
                    </div>
                    <div className="mt-0.5 text-[11px] text-ink-500">
                      {shop?.name} · {shop?.city}
                    </div>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </div>
    </Screen>
  );
}
