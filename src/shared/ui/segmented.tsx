"use client";

import * as React from "react";
import { cn } from "@/shared/lib/cn";

export interface SegmentedOption {
  value: string;
  label: string;
}

interface SegmentedProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

/** iOS-style pill segmented control used across schedule/finance tabs. */
export function Segmented({ options, value, onChange, className }: SegmentedProps) {
  return (
    <div className={cn("flex gap-1.5 rounded-pill bg-line-soft p-1", className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "grid h-[38px] flex-1 place-items-center rounded-pill text-sm font-semibold transition-colors",
              active
                ? "bg-white text-ink shadow-[0_0_8px_0_rgba(230,232,235,.9)]"
                : "text-ink-500",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
