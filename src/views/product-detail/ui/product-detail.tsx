"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatSom } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Tint } from "@/shared/ui/tint";
import { QtyStepper, Spinner } from "@/shared/ui/misc";
import { StickyBar } from "@/shared/ui/screen";
import { getStorefront, getProduct, type Product } from "@/entities/product";
import { getShop, type Shop } from "@/entities/shop";
import { useCart } from "@/features/cart";

export function ProductDetail({ shop, product }: { shop: Shop; product: Product }) {
  const router = useRouter();
  const add = useCart((s) => s.add);

  const firstColor = product.colors?.[0]?.name;
  const firstSize = product.sizes?.find((s) => s.available)?.label;
  const [color, setColor] = useState<string | undefined>(firstColor);
  const [size, setSize] = useState<string | undefined>(firstSize);
  const [qty, setQty] = useState(1);
  const [expanded, setExpanded] = useState(false);

  const needsSize = (product.sizes?.length ?? 0) > 0;
  const canBuy = product.inStock && (!needsSize || Boolean(size));

  const onAdd = () => {
    if (!canBuy) return;
    add(
      {
        productId: product.id,
        shop: shop.slug,
        name: product.name,
        price: product.price,
        tint: product.tint,
        size,
        color,
      },
      qty,
    );
    router.push(routes.cart(shop.slug));
  };

  const desc = product.description ?? "";
  const long = desc.length > 140;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <main className="relative flex-1 overflow-y-auto no-scrollbar pb-2">
        {/* Image */}
        <Tint tint={product.tint} className="aspect-[4/5] overflow-hidden">
          {product.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image}
              alt={product.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <button
            onClick={() => router.push(routes.shop(shop.slug))}
            aria-label="Назад"
            className="absolute left-3.5 top-3.5 grid h-[38px] w-[38px] place-items-center rounded-full bg-white/90 text-ink backdrop-blur"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </button>
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/50" />
          )}
          {!product.inStock && (
            <div className="absolute bottom-3.5 left-3.5 rounded-pill bg-ink px-3 py-1.5 text-xs font-semibold text-white">
              Нет в наличии
            </div>
          )}
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-[5px] rounded-full",
                  i === 0 ? "w-[18px] bg-ink" : "w-[5px] bg-ink/25",
                )}
              />
            ))}
          </div>
        </Tint>

        <div className="px-4 pt-4">
          <h1 className="text-[19px] font-bold leading-snug">{product.name}</h1>
          <div
            className={cn(
              "mt-2 text-2xl font-extrabold tracking-[-0.02em]",
              !product.inStock && "text-ink-400",
            )}
          >
            {formatSom(product.price)}
          </div>
          <div className="mt-1.5">
            {product.inStock ? (
              <span className="text-[13px] font-medium text-success">Есть в наличии</span>
            ) : (
              <span className="text-[13px] font-medium text-ink-400">
                Позиция распродана
              </span>
            )}
          </div>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-[18px]">
              <div className="mb-2 text-[13px] font-semibold text-ink-600">
                Цвет · {color}
              </div>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-full p-1 ring-2 transition",
                      color === c.name ? "ring-brand" : "ring-transparent",
                    )}
                  >
                    <span
                      className="h-full w-full rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.06)]"
                      style={{ background: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-[18px]">
              <div className="mb-2 flex items-baseline justify-between">
                <div className="text-[13px] font-semibold text-ink-600">Размер</div>
                <span className="text-[13px] text-brand">Таблица размеров</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => {
                  const selected = size === s.label;
                  return (
                    <button
                      key={s.label}
                      disabled={!s.available}
                      onClick={() => setSize(s.label)}
                      className={cn(
                        "grid h-[46px] min-w-[56px] place-items-center rounded-[14px] px-3.5 text-[15px] font-semibold transition",
                        !s.available &&
                          "cursor-not-allowed bg-[#fafafa] text-ink-300 line-through",
                        s.available &&
                          !selected &&
                          "border border-line bg-white text-ink",
                        selected && "border border-brand bg-brand-soft text-brand",
                      )}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Attributes (simple products) */}
          {product.attributes && product.attributes.length > 0 && (
            <div className="mt-[18px] flex flex-col gap-px overflow-hidden rounded-[14px] bg-line-soft">
              {product.attributes.map((a) => (
                <div
                  key={a.label}
                  className="flex justify-between bg-white px-4 py-3.5 text-[15px]"
                >
                  <span className="text-ink-500">{a.label}</span>
                  <span className="font-semibold">{a.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Description */}
          {desc && (
            <>
              <div className="my-[18px] h-px bg-line-soft" />
              <p
                className={cn(
                  "text-sm leading-relaxed text-ink-700",
                  !expanded && long && "line-clamp-3",
                )}
              >
                {desc}
              </p>
              {long && (
                <button
                  onClick={() => setExpanded((v) => !v)}
                  className="mt-1.5 text-sm font-semibold text-brand"
                >
                  {expanded ? "Свернуть" : "Показать полностью"}
                </button>
              )}
            </>
          )}
        </div>
      </main>

      <StickyBar>
        {product.inStock ? (
          <div className="flex items-center gap-2.5">
            <QtyStepper value={qty} onChange={setQty} />
            <Button onClick={onAdd} disabled={!canBuy} className="h-[52px] flex-1">
              {needsSize && !size ? "Выберите размер" : "В корзину"}
            </Button>
          </div>
        ) : (
          <Button variant="outline" size="lg">
            Сообщить о поступлении
          </Button>
        )}
      </StickyBar>
    </div>
  );
}

/**
 * Client loader for /[shop]/p/[id]: fetches the real product from the backend
 * storefront (falls back to demo mock data), then renders ProductDetail.
 */
export function ProductDetailLoader({ slug, id }: { slug: string; id: string }) {
  const router = useRouter();
  const [state, setState] = useState<
    { kind: "loading" } | { kind: "ready"; shop: Shop; product: Product } | { kind: "notfound" }
  >({ kind: "loading" });

  useEffect(() => {
    let alive = true;
    setState({ kind: "loading" });
    getStorefront(slug)
      .then((data) => {
        if (!alive) return;
        const product = data.items.find((p) => p.id === id);
        setState(product ? { kind: "ready", shop: data.shop, product } : { kind: "notfound" });
      })
      .catch(() => {
        // demo mock fallback
        const shop = getShop(slug);
        const product = getProduct(id);
        if (!alive) return;
        setState(
          shop && product && product.shop === shop.slug
            ? { kind: "ready", shop, product }
            : { kind: "notfound" },
        );
      });
    return () => {
      alive = false;
    };
  }, [slug, id]);

  if (state.kind === "loading") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }
  if (state.kind === "notfound") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-8 text-center">
        <div className="text-lg font-bold">Товар не найден</div>
        <button onClick={() => router.push(routes.shop(slug))} className="mt-4 text-[15px] font-semibold text-brand">
          Вернуться в витрину
        </button>
      </div>
    );
  }
  return <ProductDetail shop={state.shop} product={state.product} />;
}
