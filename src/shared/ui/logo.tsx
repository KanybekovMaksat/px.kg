import * as React from "react";
import { cn } from "@/shared/lib/cn";

/** The px.kg mark — a rounded blue square with "px". */
export function Logo({
  size = 30,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid place-items-center rounded-[9px] bg-brand font-extrabold text-white",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      px
    </div>
  );
}

export function Wordmark({ sub }: { sub?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <Logo />
      <div>
        <div className="text-sm font-bold leading-none">px.kg</div>
        {sub && <div className="mt-0.5 text-[11px] text-ink-400">{sub}</div>}
      </div>
    </div>
  );
}
