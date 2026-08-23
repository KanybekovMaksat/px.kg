/** Central route builders so navigation stays consistent across the app. */
export const routes = {
  home: "/",
  business: "/business",
  login: "/login",
  create: "/create",
  offline: "/offline",

  // Customer storefront (per shop slug)
  shop: (slug: string) => `/${slug}`,
  product: (slug: string, id: string) => `/${slug}/p/${id}`,
  cart: (slug: string) => `/${slug}/cart`,
  checkout: (slug: string) => `/${slug}/checkout`,
  success: (slug: string) => `/${slug}/success`,
  book: (slug: string, serviceId: string) => `/${slug}/book/${serviceId}`,

  // Merchant cabinet — ordered by the prototype's cabinet groups (8 → 9 → 10)
  cabinet: "/cabinet", // 9 · каталог (tab root)

  // 8 · заказы и записи
  cabinetOrders: "/cabinet/orders",
  cabinetOrder: (num: number | string) => `/cabinet/orders/${num}`,

  // 9 · каталог и витрина
  cabinetNewProduct: "/cabinet/catalog/new",
  cabinetSchedule: "/cabinet/schedule",
  cabinetSettings: "/cabinet/settings",

  // 10 · деньги и тариф
  cabinetAnalytics: "/cabinet/analytics",
  cabinetFinance: "/cabinet/finance",
  cabinetTariff: "/cabinet/tariff",
} as const;
