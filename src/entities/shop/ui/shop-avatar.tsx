import * as React from "react";
import { cn } from "@/shared/lib/cn";
import type { Shop } from "../model/types";

/** Round shop avatar sitting over the cover. Renders a glyph or monogram. */
export function ShopAvatar({
  shop,
  size = 84,
  className,
}: {
  shop: Shop;
  size?: number;
  className?: string;
}) {
  const isMonogram = shop.avatarGlyph.length === 1 && /[A-ZА-Я]/.test(shop.avatarGlyph);
  return (
    <div
      className={cn("rounded-full bg-white p-[3px] shadow-soft", className)}
      style={{ width: size, height: size }}
    >
      <div
        className="grid h-full w-full place-items-center rounded-full font-extrabold text-brand"
        style={{ background: shop.avatarTint, fontSize: size * 0.36 }}
      >
        {isMonogram ? shop.avatarGlyph : <span className="text-ink">{shop.avatarGlyph}</span>}
      </div>
    </div>
  );
}
