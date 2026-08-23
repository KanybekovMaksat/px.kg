"use client";

import * as React from "react";
import { cn } from "@/shared/lib/cn";

interface PillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  size?: "sm" | "md";
}

/** Filter / category chip used throughout catalogs and cabinet. */
export const Pill = React.forwardRef<HTMLButtonElement, PillProps>(
  ({ active, size = "md", className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(
        "flex-none rounded-pill font-semibold transition-colors tap-highlight-none",
        size === "md" ? "px-4 py-2.5 text-sm" : "px-3.5 py-2 text-[13px]",
        active
          ? "bg-ink text-white"
          : "border border-line bg-white text-ink hover:border-ink-400",
        className,
      )}
      {...props}
    />
  ),
);
Pill.displayName = "Pill";
