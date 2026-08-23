export interface Service {
  id: string;
  shop: string;
  name: string;
  durationMin: number;
  price: number;
  group: string;
}

export interface Master {
  id: string;
  shop: string;
  name: string;
  role: string;
  tint: string;
  /** Nearest free slot label, e.g. "Сегодня 14:00". */
  nearest: string;
  soon: boolean;
}

export interface ServicePackage {
  id: string;
  shop: string;
  name: string;
  price: number;
  mode: string; // "Онлайн" | "Очно"
  dur: string; // "60 мин"
  desc: string;
}
