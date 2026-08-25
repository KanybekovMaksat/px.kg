"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/entities/session";
import { routes } from "@/shared/config/routes";

/**
 * Client-side route guard. Redirects to /login only once the persisted session
 * has been rehydrated from localStorage — otherwise a page reload sees null
 * tokens for a tick and wrongly bounces a signed-in user to /login.
 *
 * A present refreshToken counts as "signed in" even if the access token is
 * missing/expired: apiRequest transparently refreshes on the first 401.
 */
export function useRequireAuth(): { ready: boolean } {
  const router = useRouter();
  const hasHydrated = useSession((s) => s.hasHydrated);
  const accessToken = useSession((s) => s.accessToken);
  const refreshToken = useSession((s) => s.refreshToken);
  const authed = !!accessToken || !!refreshToken;

  useEffect(() => {
    if (hasHydrated && !authed) {
      router.replace(routes.login);
    }
  }, [hasHydrated, authed, router]);

  return { ready: hasHydrated && authed };
}
