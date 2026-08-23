/** Authenticated user as returned by the backend (`serializeUser`). */
export interface SessionUser {
  id: string;
  email: string | null;
  emailVerified: boolean;
  phone: string | null;
  phoneVerified: boolean;
  name: string | null;
  avatarUrl: string | null;
  locale: string;
  role: string;
  createdAt: string;
}

/** Token pair + user returned by auth endpoints. */
export interface AuthResult {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  user?: SessionUser;
}
