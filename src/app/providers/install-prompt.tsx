"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { Logo } from "@/shared/ui/logo";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "px-install-dismissed";

/** Lightweight A2HS banner that appears when the browser allows install. */
export function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY)) return;
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(DISMISS_KEY, "1");
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    dismiss();
  };

  if (!visible) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[60] px-3 pt-3 safe-top">
      <div className="pointer-events-auto flex animate-rise items-center gap-3 rounded-2xl border border-line bg-white/95 p-3 shadow-soft backdrop-blur">
        <Logo size={38} />
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-bold leading-tight">Установить px.kg</div>
          <div className="truncate text-[12px] text-ink-500">
            Витрина на экране «Домой», работает офлайн
          </div>
        </div>
        <button
          onClick={install}
          className="flex h-9 items-center gap-1.5 rounded-pill bg-brand px-3.5 text-[13px] font-semibold text-white"
        >
          <Download className="h-3.5 w-3.5" /> Установить
        </button>
        <button
          onClick={dismiss}
          aria-label="Скрыть"
          className="grid h-8 w-8 place-items-center rounded-full text-ink-400 hover:bg-line-soft"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
