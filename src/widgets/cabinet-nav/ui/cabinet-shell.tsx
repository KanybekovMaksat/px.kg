"use client";

import * as React from "react";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useRequireAuth } from "@/features/auth";
import { useMyShop } from "@/entities/shop";
import { routes } from "@/shared/config/routes";
import { Spinner } from "@/shared/ui/misc";
import { CabinetNav } from "./cabinet-nav";

/**
 * Cabinet frame: a scrollable body plus the pinned bottom tab bar. Requires an
 * authenticated session (→ /login) AND a shop (→ /create onboarding) before the
 * cabinet renders. Full-screen editors opt out of the tab bar.
 */
export function CabinetShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready } = useRequireAuth();
  const { shop, loaded, loading, load } = useMyShop();

  useEffect(() => {
    if (ready) void load();
  }, [ready, load]);

  useEffect(() => {
    if (ready && loaded && !shop) router.replace(routes.create);
  }, [ready, loaded, shop, router]);

  const fullscreen =
    pathname.startsWith("/cabinet/catalog/new") ||
    /^\/cabinet\/orders\/.+/.test(pathname);

  // Wait for auth + shop resolution before showing the cabinet.
  if (!ready || !loaded || loading || !shop) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (fullscreen) {
    return <div className="flex min-h-0 flex-1 flex-col">{children}</div>;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative flex-1 overflow-y-auto overflow-x-hidden no-scrollbar">
        {children}
      </div>
      <CabinetNav />
    </div>
  );
}
