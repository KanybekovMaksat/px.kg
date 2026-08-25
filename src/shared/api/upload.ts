"use client";

import { API_BASE_URL } from "@/shared/config/env";
import { useSession } from "@/entities/session";
import { ApiError } from "./http";

/**
 * Upload an image to the backend (multipart) and get back its public URL.
 * Separate from apiRequest because it sends FormData, not JSON.
 */
export async function uploadImage(file: File): Promise<{ url: string; key: string }> {
  const token = useSession.getState().accessToken;
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${API_BASE_URL}/uploads/image`, {
    method: "POST",
    credentials: "include",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: form,
  });

  const text = await res.text();
  const payload = text ? safeJson(text) : null;
  if (!res.ok) {
    const message =
      (payload && typeof payload === "object" && "message" in payload
        ? String((payload as Record<string, unknown>).message)
        : null) || `Не удалось загрузить файл (${res.status})`;
    throw new ApiError(message, res.status);
  }
  return payload as { url: string; key: string };
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
