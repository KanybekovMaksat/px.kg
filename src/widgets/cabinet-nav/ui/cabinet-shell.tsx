"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { CabinetNav } from "./cabinet-nav";

/**
 * Cabinet frame: a scrollable body plus the pinned bottom tab bar. Full-screen
 * editors (the product form) opt out of the tab bar and manage their own scroll.
 */
export function CabinetShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const fullscreen =
    pathname.startsWith("/cabinet/catalog/new") ||
    /^\/cabinet\/orders\/.+/.test(pathname);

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
