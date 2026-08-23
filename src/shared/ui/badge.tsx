import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-pill px-2.5 py-1 text-[11px] font-bold leading-none",
  {
    variants: {
      tone: {
        success: "bg-success-soft text-success",
        brand: "bg-brand-soft text-brand",
        warn: "bg-warn text-white",
        warnSoft: "bg-warn-soft text-warn-ink",
        neutral: "bg-line-soft text-ink-600",
        danger: "bg-danger-soft text-danger-ink",
        dark: "bg-ink text-white",
        new: "bg-brand text-white",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { badgeVariants };
