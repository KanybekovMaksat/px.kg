import * as React from "react";
import { cn } from "@/shared/lib/cn";

/** Field label, matching the prototype's 13px / 600 / #525252 style. */
export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-2 block text-[13px] font-semibold text-ink-600", className)}
      {...props}
    />
  );
}
