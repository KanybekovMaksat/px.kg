const DOW = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const MON = [
  "янв",
  "фев",
  "мар",
  "апр",
  "мая",
  "июн",
  "июл",
  "авг",
  "сен",
  "окт",
  "ноя",
  "дек",
];

export interface DayCell {
  key: string;
  dow: string;
  day: number;
  month: string;
  label: string; // "23 авг"
}

/** Next `count` days starting today. Client-only (uses local Date). */
export function nextDays(count: number, from = new Date()): DayCell[] {
  const out: DayCell[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(from);
    d.setDate(from.getDate() + i);
    out.push({
      key: d.toISOString().slice(0, 10),
      dow: DOW[d.getDay()],
      day: d.getDate(),
      month: MON[d.getMonth()],
      label: `${d.getDate()} ${MON[d.getMonth()]}`,
    });
  }
  return out;
}

export const TIME_SLOTS_2H = [
  "10:00 – 12:00",
  "12:00 – 14:00",
  "14:00 – 16:00",
  "16:00 – 18:00",
  "18:00 – 20:00",
  "20:00 – 22:00",
];
