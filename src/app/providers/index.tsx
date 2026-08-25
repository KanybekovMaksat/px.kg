import * as React from "react";
import { PwaRegister } from "./pwa-register";
// InstallPrompt (A2HS "Установить px.kg" banner) is intentionally hidden for now.
// Keep the import path/component around — we'll re-enable it later.
// import { InstallPrompt } from "./install-prompt";

/** App-layer providers + PWA glue, mounted once in the root layout. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PwaRegister />
      {/* <InstallPrompt /> — hidden for now, re-enable when ready */}
      {children}
    </>
  );
}
