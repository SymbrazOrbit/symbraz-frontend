const ACCESS_TOKEN_KEY = "symbraz_access_token";
const REFRESH_TOKEN_KEY = "symbraz_refresh_token";

function isBrowser() {
  return typeof window !== "undefined";
}

export function setTokens(accessToken: string, refreshToken: string) {
  if (!isBrowser()) return;
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function getAccessToken(): string | null {
  if (!isBrowser()) return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  if (!isBrowser()) return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function clearTokens() {
  if (!isBrowser()) return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/**
 * Not wired into any UI yet (out of scope for this task) — provided so the
 * next feature that needs "log the user out" doesn't reinvent this.
 */
export function logout() {
  clearTokens();
  if (isBrowser()) window.location.href = "/login";
}
