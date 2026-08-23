"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/entities/session";
import { useMounted } from "@/shared/lib/use-mounted";
import { routes } from "@/shared/config/routes";

/**
 * Client-side route guard. Redirects to /login when there is no session.
 * Returns whether the session is ready to render protected content.
 */
export function useRequireAuth(): { ready: boolean } {
  const router = useRouter();
  const mounted = useMounted();
  const accessToken = useSession((s) => s.accessToken);

  useEffect(() => {
    if (mounted && !accessToken) {
      router.replace(routes.login);
    }
  }, [mounted, accessToken, router]);

  return { ready: mounted && !!accessToken };
}
