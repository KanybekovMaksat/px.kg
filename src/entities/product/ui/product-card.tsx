import * as React from "react";
import Link from "next/link";
import { Tint } from "@/shared/ui/tint";
import { formatSom } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import type { Product } from "../model/types";

/** Storefront grid card: soft photo, out-of-stock chip, name, price. */
export function ProductCard({
  product,
  href,
  className,
}: {
  product: Product;
  href?: string;
  className?: string;
}) {
  const body = (
    <>
      <Tint tint={product.tint} className="aspect-[3/4] overflow-hidden rounded-2xl">
        {product.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/50 to-transparent" />
        {!product.inStock && (
          <div className="absolute left-2 top-2 rounded-pill bg-ink/70 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
            Нет в наличии
          </div>
        )}
      </Tint>
      <div className="mt-2 line-clamp-2 text-[15px] font-medium leading-tight">
        {product.name}
      </div>
      <div className="mt-0.5 text-base font-bold">{formatSom(product.price)}</div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn("block tap-highlight-none", className)}>
        {body}
      </Link>
    );
  }
  return <div className={className}>{body}</div>;
}
