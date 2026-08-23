import * as React from "react";
import { Instagram, Phone } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { ShopAvatar, type Shop } from "@/entities/shop";
import { whatsappLink } from "@/features/cart";

/** Storefront hero for retail & service shops: cover, avatar, name, actions. */
export function ShopHero({ shop }: { shop: Shop }) {
  return (
    <div>
      <div className="h-[140px]" style={{ background: shop.cover }} />
      <div className="px-4">
        <ShopAvatar shop={shop} className="-mt-[42px]" />
        <div className="mt-3 flex items-center gap-2">
          <h1 className="text-[23px] font-extrabold tracking-[-0.02em]">{shop.name}</h1>
          {shop.open && <Badge tone="success">Открыто</Badge>}
        </div>
        <p className="mt-1.5 text-[15px] leading-snug text-ink-600">{shop.tagline}</p>
        <p className="mt-1.5 text-[13px] text-ink-400">
          {shop.city} · {shop.hoursNote}
        </p>
        <div className="mt-3.5 flex gap-2">
          <a
            href={whatsappLink(shop.whatsapp, `Здравствуйте, ${shop.name}!`)}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-[14px] bg-success text-[15px] font-semibold text-white hover:bg-success-bright"
          >
            WhatsApp
          </a>
          {shop.instagram && (
            <a
              href={`https://instagram.com/${shop.instagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-12 w-12 place-items-center rounded-[14px] bg-line-soft hover:bg-line"
            >
              <Instagram className="h-[18px] w-[18px]" />
            </a>
          )}
          <a
            href={`tel:${shop.phone.replace(/\s/g, "")}`}
            aria-label="Позвонить"
            className="grid h-12 w-12 place-items-center rounded-[14px] bg-line-soft hover:bg-line"
          >
            <Phone className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </div>
  );
}

/** Shop footer card with hours/address + share row. */
export function ShopInfoCard({ shop }: { shop: Shop }) {
  return (
    <div className="mx-4 mt-7 rounded-[20px] bg-line-soft p-4 text-sm leading-[1.7] text-ink-600">
      <div className="mb-1.5 font-bold text-ink">{shop.name}</div>
      {shop.address}
      <div className="mt-3.5 flex gap-2">
        <span className="rounded-pill bg-white px-4 py-2.5 text-sm font-semibold">
          Поделиться
        </span>
        <span className="rounded-pill bg-white px-4 py-2.5 text-sm font-medium text-ink-400">
          Сделано на px.kg
        </span>
      </div>
    </div>
  );
}
