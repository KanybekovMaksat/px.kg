"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { SessionUser } from "./types";

interface SessionState {
  accessToken: string | null;
  refreshToken: string | null;
  user: SessionUser | null;
  /** Set the full session after a successful login/refresh. */
  setSession: (data: {
    accessToken: string;
    refreshToken: string;
    user?: SessionUser | null;
  }) => void;
  /** Replace just the token pair (refresh rotation). */
  setTokens: (accessToken: string, refreshToken: string) => void;
  setUser: (user: SessionUser | null) => void;
  clear: () => void;
}

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      setSession: ({ accessToken, refreshToken, user }) =>
        set((s) => ({
          accessToken,
          refreshToken,
          user: user ?? s.user,
        })),
      setTokens: (accessToken, refreshToken) => set({ accessToken, refreshToken }),
      setUser: (user) => set({ user }),
      clear: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    {
      name: "px-session",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

/** True when a user is currently signed in. */
export function isAuthenticated(): boolean {
  return !!useSession.getState().accessToken;
}
