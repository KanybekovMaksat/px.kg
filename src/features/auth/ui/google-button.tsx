"use client";

import * as React from "react";
import { GOOGLE_CLIENT_ID } from "@/shared/config/env";
import { loadGoogleIdentity, type GoogleCredentialResponse } from "../lib/google";
import { loginWithGoogle } from "../api/auth-api";

interface GoogleButtonProps {
  onSuccess: () => void;
  onError?: (message: string) => void;
  text?: "signin_with" | "signup_with" | "continue_with";
}

/**
 * Renders the official Google Identity Services button. On sign-in it receives
 * an ID token, exchanges it with the backend for a session, then calls
 * `onSuccess`. The button is width-matched to its container.
 */
export function GoogleButton({ onSuccess, onError, text = "continue_with" }: GoogleButtonProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const btnRef = React.useRef<HTMLDivElement>(null);
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  // Keep the latest callbacks without re-initializing GIS.
  const cbRef = React.useRef({ onSuccess, onError });
  cbRef.current = { onSuccess, onError };

  React.useEffect(() => {
    let cancelled = false;

    async function handleCredential(resp: GoogleCredentialResponse) {
      if (!resp?.credential) return;
      setPending(true);
      try {
        await loginWithGoogle(resp.credential);
        if (!cancelled) cbRef.current.onSuccess();
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Не удалось войти через Google";
        if (!cancelled) cbRef.current.onError?.(msg);
      } finally {
        if (!cancelled) setPending(false);
      }
    }

    loadGoogleIdentity()
      .then((id) => {
        if (cancelled || !btnRef.current) return;
        id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleCredential,
          use_fedcm_for_prompt: true,
        });
        const width = Math.min(400, Math.round(wrapRef.current?.offsetWidth || 340));
        btnRef.current.innerHTML = "";
        id.renderButton(btnRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text,
          shape: "rectangular",
          logo_alignment: "center",
          width,
          locale: "ru",
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="w-full">
      {/* GIS renders its own button element here */}
      <div ref={btnRef} className="flex w-full justify-center [&>div]:!w-full" />
      {pending && (
        <p className="mt-2 text-center text-[13px] text-ink-400">Входим через Google…</p>
      )}
      {failed && (
        <p className="mt-2 text-center text-[13px] text-danger">
          Не удалось загрузить Google. Проверьте соединение.
        </p>
      )}
    </div>
  );
}
