/**
 * Public runtime config (baked into the client bundle at build time via
 * NEXT_PUBLIC_*). Fallbacks match the production deployment so the app works
 * even if an env var is missing, but prefer setting them explicitly.
 */

/** Backend REST base, e.g. https://px.bashtup.com/api/v1 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "https://px.bashtup.com/api/v1";

/** Google Identity Services OAuth 2.0 Web client id (shared with backend). */
export const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
  "704198850809-vvat53tr7gl47rboqg03n8k1n2bdm36k.apps.googleusercontent.com";

/** Default country dialing code for phone login (Kyrgyzstan). */
export const PHONE_CC = "+996";
