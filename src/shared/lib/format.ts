/** Format an integer amount of som with thin spaces: 7700 -> "7 700 сом". */
export function formatSom(value: number): string {
  return `${formatNumber(value)} сом`;
}

/** Group thousands with a regular space (matches the prototype's "184 300"). */
export function formatNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/** Pluralize a Russian noun by count: plural(2, ["позиция","позиции","позиций"]). */
export function plural(n: number, forms: [string, string, string]): string {
  const abs = Math.abs(n) % 100;
  const n1 = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (n1 > 1 && n1 < 5) return forms[1];
  if (n1 === 1) return forms[0];
  return forms[2];
}

export function positionsLabel(n: number): string {
  return `${n} ${plural(n, ["позиция", "позиции", "позиций"])}`;
}

export function ordersLabel(n: number): string {
  return `${n} ${plural(n, ["заказ", "заказа", "заказов"])}`;
}
