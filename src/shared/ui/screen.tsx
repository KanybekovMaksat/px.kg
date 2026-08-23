import * as React from "react";
import { cn } from "@/shared/lib/cn";

/**
 * A single mobile screen: an optional pinned header, a scrollable body, and an
 * optional pinned bottom slot (CTA bar or nav). Fills the app viewport column.
 */
export function Screen({
  children,
  header,
  bottom,
  className,
  bodyClassName,
}: {
  children: React.ReactNode;
  header?: React.ReactNode;
  bottom?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={cn("flex min-h-0 flex-1 flex-col", className)}>
      {header}
      <main
        className={cn(
          "relative flex-1 overflow-y-auto overflow-x-hidden no-scrollbar",
          bodyClassName,
        )}
      >
        {children}
      </main>
      {bottom}
    </div>
  );
}

/** White bottom bar with hairline top and safe-area padding — holds a CTA. */
export function StickyBar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex-none border-t border-line-soft bg-white px-4 pb-4 pt-3 safe-bottom",
        className,
      )}
    >
      {children}
    </div>
  );
}
