import * as React from "react";
import { cn } from "@/shared/lib/cn";

/**
 * Placeholder "photo" surface. The prototype represents every product image as
 * a soft colour block; with mock data we keep that language. `tint` is any CSS
 * background value (hex or gradient). An optional glyph sits centred on top.
 */
export function Tint({
  tint,
  glyph,
  className,
  children,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { tint?: string; glyph?: string }) {
  return (
    <div
      className={cn("relative overflow-hidden bg-line-soft", className)}
      style={{ background: tint, ...style }}
      {...props}
    >
      {glyph ? (
        <span className="absolute inset-0 grid place-items-center text-[28px] opacity-90">
          {glyph}
        </span>
      ) : null}
      {children}
    </div>
  );
}
