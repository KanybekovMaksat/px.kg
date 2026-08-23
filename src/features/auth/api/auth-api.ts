"use client";

import { apiRequest } from "@/shared/api/http";
import { useSession } from "@/entities/session";
import type { AuthResult, SessionUser } from "@/entities/session";

interface OtpRequestResponse {
  ok: boolean;
  phone: string;
  /** Present only when the backend runs with AUTH_OTP_DEV_ECHO=true. */
  devCode?: string;
}

/** Ask the backend to send a WhatsApp login code to a phone number. */
export function requestPhoneOtp(phone: string): Promise<OtpRequestResponse> {
  return apiRequest<OtpRequestResponse>("/auth/otp/request", {
    method: "POST",
    auth: false,
    body: { phone },
  });
}

/** Verify the WhatsApp code and start a session. */
export async function verifyPhoneOtp(phone: string, code: string): Promise<AuthResult> {
  const result = await apiRequest<AuthResult>("/auth/otp/verify", {
    method: "POST",
    auth: false,
    body: { phone, code },
  });
  persistSession(result);
  return result;
}

/** Exchange a Google ID token for a session. */
export async function loginWithGoogle(idToken: string): Promise<AuthResult> {
  const result = await apiRequest<AuthResult>("/auth/google", {
    method: "POST",
    auth: false,
    body: { idToken },
  });
  persistSession(result);
  return result;
}

/** Fetch the current user (validates the access token). */
export function fetchMe(): Promise<SessionUser> {
  return apiRequest<SessionUser>("/auth/me", { method: "GET" });
}

/** Revoke the refresh token server-side and clear the local session. */
export async function logout(): Promise<void> {
  const { refreshToken, clear } = useSession.getState();
  try {
    await apiRequest("/auth/logout", {
      method: "POST",
      body: { refreshToken },
    });
  } catch {
    /* best-effort — clear locally regardless */
  }
  clear();
}

function persistSession(result: AuthResult) {
  useSession.getState().setSession({
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    user: result.user ?? null,
  });
}
