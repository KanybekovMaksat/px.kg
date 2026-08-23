import { formatSom } from "@/shared/lib/format";
import type { CartItem } from "../model/store";

/** Build the WhatsApp order message a buyer would send to the shop. */
export function buildOrderMessage(opts: {
  shopName: string;
  items: CartItem[];
  total: number;
  name?: string;
  phone?: string;
  comment?: string;
}): string {
  const lines: string[] = [];
  lines.push(`Здравствуйте, ${opts.shopName}! Заказ с витрины px.kg:`);
  lines.push("");
  for (const it of opts.items) {
    const variant = [it.size, it.color].filter(Boolean).join(", ");
    lines.push(
      `• ${it.name}${variant ? ` (${variant})` : ""} ×${it.qty} — ${formatSom(
        it.price * it.qty,
      )}`,
    );
  }
  lines.push("");
  lines.push(`Итого: ${formatSom(opts.total)}`);
  if (opts.name) lines.push(`Имя: ${opts.name}`);
  if (opts.phone) lines.push(`Телефон: ${opts.phone}`);
  if (opts.comment) lines.push(`Комментарий: ${opts.comment}`);
  return lines.join("\n");
}

export function whatsappLink(phone: string, message: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
