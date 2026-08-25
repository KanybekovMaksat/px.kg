export type {
  Product,
  ProductSize,
  ProductColor,
  ProductAttr,
  ShopCategory,
} from "./model/types";
export {
  PRODUCTS,
  SHOP_CATEGORIES,
  productsByShop,
  getProduct,
  categoriesForShop,
} from "./model/mock";
export { ProductCard } from "./ui/product-card";
export {
  getStorefront,
  listOwnedItems,
  createItem,
  updateItem,
  deleteItem,
  listCategories,
  createCategory,
  mapApiItem,
  mapApiCategories,
  type ApiItem,
  type ApiCategory,
  type ItemInput,
  type StorefrontData,
} from "./api";
