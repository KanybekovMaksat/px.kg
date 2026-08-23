import * as React from "react";

const LINKS = [
  "О проекте",
  "Для бизнеса",
  "Контакты",
  "Документы",
  "Instagram",
  "Telegram",
];

/** Marketplace / landing footer with muted link list. */
export function SiteFooter() {
  return (
    <div className="px-5 pb-8 pt-6 text-[12px] leading-7 text-ink-400">
      {LINKS.join(" · ")}
      <div className="mt-3 text-ink-300">© 2026 px.kg · Бишкек, Кыргызстан</div>
    </div>
  );
}
