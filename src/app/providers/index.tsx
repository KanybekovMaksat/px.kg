import * as React from "react";
import { PwaRegister } from "./pwa-register";
import { InstallPrompt } from "./install-prompt";

/** App-layer providers + PWA glue, mounted once in the root layout. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PwaRegister />
      <InstallPrompt />
      {children}
    </>
  );
}
