"use client";

import { API_BASE_URL } from "@/shared/config/env";
import { useSession } from "@/entities/session";

export class ApiError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** Attach the access token (default true). */
  auth?: boolean;
  /** Internal: prevents infinite refresh loops. */
  _retry?: boolean;
}

function extractMessage(payload: unknown, fallback: string): { message: string; code?: string } {
  if (payload && typeof payload === "object") {
    const p = payload as Record<string, unknown>;
    const err = (p.error ?? p) as Record<string, unknown>;
    const message =
      (typeof err.message === "string" && err.message) ||
      (typeof p.message === "string" && p.message) ||
      fallback;
    const code =
      (typeof err.code === "string" && err.code) ||
      (typeof p.code === "string" && p.code) ||
      undefined;
    return { message, code };
  }
  return { message: fallback };
}

// Single-flight refresh so concurrent 401s trigger one refresh call.
let refreshPromise: Promise<boolean> | null = null;

async function refreshTokens(): Promise<boolean> {
  const { refreshToken, setTokens, clear } = useSession.getState();
  if (!refreshToken) return false;
  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ refreshToken }),
    });
    if (!res.ok) {
      clear();
      return false;
    }
    const data = (await res.json()) as { accessToken: string; refreshToken: string };
    setTokens(data.accessToken, data.refreshToken);
    return true;
  } catch {
    return false;
  }
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, auth = true, headers, _retry, ...rest } = options;
  const token = useSession.getState().accessToken;

  const finalHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string> | undefined),
  };
  if (auth && token) finalHeaders.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: finalHeaders,
    credentials: "include",
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  // Try a one-time refresh on an expired access token.
  if (res.status === 401 && auth && !_retry && useSession.getState().refreshToken) {
    refreshPromise = refreshPromise ?? refreshTokens();
    const ok = await refreshPromise;
    refreshPromise = null;
    if (ok) return apiRequest<T>(path, { ...options, _retry: true });
  }

  const text = await res.text();
  const payload = text ? safeJson(text) : null;

  if (!res.ok) {
    const { message, code } = extractMessage(payload, `Ошибка запроса (${res.status})`);
    throw new ApiError(message, res.status, code);
  }
  return payload as T;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
