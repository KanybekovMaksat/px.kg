export interface ProductSize {
  label: string;
  available: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductAttr {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  shop: string;
  name: string;
  price: number;
  tint: string;
  /** Category id (see SHOP_CATEGORIES). */
  category: string;
  inStock: boolean;
  variant: "simple" | "apparel";
  description?: string;
  sizes?: ProductSize[];
  colors?: ProductColor[];
  attributes?: ProductAttr[];
  /** Main photo URL (real products); when absent the card falls back to `tint`. */
  image?: string;
  /** All photo URLs (gallery). */
  images?: string[];
  /** Small meta line (e.g. size + colour) for cart rows. */
  views?: number;
}

export interface ShopCategory {
  id: string;
  name: string;
}
