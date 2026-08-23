"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/shared/lib/cn";

/** Sticky screen header with a back affordance, title and optional right slot. */
export function TopBar({
  title,
  subtitle,
  onBack,
  backHref,
  right,
  border = true,
  className,
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  onBack?: () => void;
  backHref?: string;
  right?: React.ReactNode;
  border?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const showBack = onBack || backHref !== undefined;

  const handleBack = () => {
    if (onBack) return onBack();
    if (backHref) return router.push(backHref);
    router.back();
  };

  return (
    <div
      className={cn(
        "sticky top-0 z-20 flex items-center gap-3 bg-white/95 px-4 py-3.5 backdrop-blur",
        border && "border-b border-line-soft",
        className,
      )}
    >
      {showBack && (
        <button
          type="button"
          onClick={handleBack}
          aria-label="Назад"
          className="-ml-1 grid h-9 w-9 place-items-center rounded-full text-ink-500 hover:bg-line-soft"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}
      {children ? (
        <div className="flex min-w-0 flex-1 items-center gap-2">{children}</div>
      ) : (
        (title || subtitle) && (
          <div className="min-w-0">
            {title && (
              <div className="truncate text-[17px] font-bold leading-tight">{title}</div>
            )}
            {subtitle && (
              <div className="truncate text-[13px] text-ink-500">{subtitle}</div>
            )}
          </div>
        )
      )}
      {right && <div className="ml-auto flex items-center gap-2">{right}</div>}
    </div>
  );
}
