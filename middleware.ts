import { NextRequest, NextResponse } from "next/server";

/**
 * Multi-tenant routing by Host.
 *
 * Every shop lives on its own subdomain `<username>.px.kg`, served by this same
 * Next.js app (nginx points *.px.kg here). This middleware maps a shop
 * subdomain onto the existing `/[shop]` storefront routes:
 *
 *   aigul.px.kg/            → /aigul
 *   aigul.px.kg/p/123       → /aigul/p/123   (storefront-relative paths)
 *   aigul.px.kg/aigul/cart  → passes through (links already include the slug)
 *
 * The apex (px.kg / www.px.kg) is the main app — marketplace, /login, /cabinet —
 * and is never rewritten. Non-px.kg hosts (localhost, previews, px.bashtup.com)
 * are treated as apex too.
 */
const ROOT_DOMAIN = "px.kg";
const APEX_HOSTS = new Set([ROOT_DOMAIN, `www.${ROOT_DOMAIN}`]);
// Subdomains that are infrastructure, never a shop.
const RESERVED_SUBS = new Set([
  "www",
  "api",
  "app",
  "admin",
  "cdn",
  "static",
  "assets",
  "mail",
  "ns1",
  "ns2",
]);

function getShopSubdomain(host: string): string | null {
  const h = host.split(":")[0].toLowerCase();
  if (APEX_HOSTS.has(h)) return null;
  if (!h.endsWith(`.${ROOT_DOMAIN}`)) return null; // localhost / other domains → apex
  const sub = h.slice(0, -(`.${ROOT_DOMAIN}`.length));
  if (!sub || sub.includes(".")) return null; // only single-level subdomains
  if (RESERVED_SUBS.has(sub)) return null;
  return sub;
}

export function middleware(req: NextRequest) {
  const sub = getShopSubdomain(req.headers.get("host") || "");
  if (!sub) return NextResponse.next();

  const { pathname } = req.nextUrl;
  // Storefront links already carry the slug — don't double-prefix.
  if (pathname === `/${sub}` || pathname.startsWith(`/${sub}/`)) {
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${sub}` : `/${sub}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Run on page routes only — skip API (proxied by nginx), Next internals and
  // any path with a file extension (static assets).
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|manifest.webmanifest|sw.js|.*\\..*).*)",
  ],
};
