"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/shared/lib/cn";

/** Uppercase caption above a group, e.g. "РАБОЧИЕ ЧАСЫ". */
export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-[13px] font-bold uppercase tracking-[0.06em] text-ink-400",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Multi-step progress bar (onboarding / checkout). */
export function StepDots({
  total,
  current,
  className,
}: {
  total: number;
  current: number;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-1.5", className)}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-1 flex-1 rounded-full",
            i < current ? "bg-brand" : "bg-line",
          )}
        />
      ))}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-[18px] w-[18px] animate-spin rounded-full border-2 border-line border-t-brand",
        className,
      )}
    />
  );
}

/** Quantity stepper − N + used in cart / product cards. */
export function QtyStepper({
  value,
  onChange,
  min = 1,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  size?: "sm" | "md";
}) {
  const btn =
    "grid place-items-center rounded-full bg-white text-ink transition disabled:text-ink-300";
  const dim = size === "md" ? "h-11 w-11" : "h-9 w-9";
  return (
    <div className="flex items-center gap-1 rounded-pill bg-line-soft p-1">
      <button
        type="button"
        aria-label="Меньше"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={cn(btn, dim)}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className={cn(
          "text-center font-bold",
          size === "md" ? "min-w-9 text-[17px]" : "min-w-7 text-[15px]",
        )}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Больше"
        onClick={() => onChange(value + 1)}
        className={cn(btn, dim)}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
