"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/shared/lib/cn";

/**
 * Bottom sheet built on Radix Dialog — constrained to the app surface,
 * matching the prototype's rounded top-sheet with a grabber.
 */
export function BottomSheet({
  open,
  onOpenChange,
  children,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}) {
  // Keep the sheet inside the mobile app column, not the full window.
  const container =
    typeof document !== "undefined"
      ? document.getElementById("app-viewport")
      : null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={container ?? undefined}>
        <Dialog.Overlay className="absolute inset-0 z-40 animate-fade-in bg-ink/40" />
        <Dialog.Content
          className={cn(
            "absolute inset-x-0 bottom-0 z-50 max-h-[94%] overflow-auto rounded-t-[26px] bg-white pb-6 no-scrollbar",
            "animate-sheet-up focus:outline-none",
            className,
          )}
        >
          <div className="flex justify-center pb-1.5 pt-2.5">
            <div className="h-1 w-10 rounded-full bg-ink-300" />
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export const SheetTitle = Dialog.Title;
export const SheetDescription = Dialog.Description;
export const SheetClose = Dialog.Close;
