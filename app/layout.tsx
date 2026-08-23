import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "@/app/styles/globals.css";
import { AppProviders } from "@/app/providers";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-onest",
  display: "swap",
});

const APP_NAME = "px.kg";
const APP_DESC =
  "Витрины кыргызских магазинов. Каталог, цены и наличие на своём адресе, заказ в WhatsApp и запись на время.";

export const metadata: Metadata = {
  metadataBase: new URL("https://px.kg"),
  applicationName: APP_NAME,
  title: {
    default: "px.kg — витрины кыргызских магазинов",
    template: "%s · px.kg",
  },
  description: APP_DESC,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_NAME,
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    title: "px.kg — витрины кыргызских магазинов",
    description: APP_DESC,
    locale: "ru_KG",
  },
};

export const viewport: Viewport = {
  themeColor: "#155dfc",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={onest.variable}>
      <body>
        <div
          id="app-viewport"
          className="relative mx-auto flex h-[100dvh] w-full max-w-app flex-col overflow-hidden bg-white"
        >
          <AppProviders>{children}</AppProviders>
        </div>
      </body>
    </html>
  );
}
