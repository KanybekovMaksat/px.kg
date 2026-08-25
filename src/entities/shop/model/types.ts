export type ShopVertical = "retail" | "services" | "expert";

export interface Shop {
  slug: string;
  name: string;
  vertical: ShopVertical;
  /** Short human category, e.g. "Одежда · Бишкек". */
  category: string;
  tagline: string;
  city: string;
  hoursNote: string;
  /** Full week hours line for the footer card. */
  address: string;
  cover: string; // CSS gradient
  avatarTint: string;
  avatarGlyph: string;
  mark: string; // 1-letter monogram for compact cards
  whatsapp: string;
  instagram?: string;
  phone: string;
  open: boolean;
  itemsCount: number;
  /** Optional logo URL for real (backend) shops. */
  logoUrl?: string;
}
