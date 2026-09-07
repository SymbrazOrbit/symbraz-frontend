import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { getAccessToken, getRefreshToken, setTokens, clearAuthState } from "@/lib/auth/token-storage";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://symbraz-api.onrender.com";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Endpoints that should never go through the token-refresh-and-retry flow below.
// A 401 from one of these means "bad credentials" or "bad/expired refresh token",
// not "access token expired" - retrying it or redirecting the page would only
// hide the real error from the caller (e.g. the login form).
const AUTH_ENDPOINTS = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"];

function isAuthEndpoint(url?: string): boolean {
  if (!url) return false;
  return AUTH_ENDPOINTS.some((endpoint) => url.includes(endpoint));
}

interface RefreshResponse {
  success: boolean;
  statusCode: number;
  data: {
    accessToken: string;
    refreshToken: string;
  };
  meta: { timestamp: string };
}

let refreshPromise: Promise<string> | null = null;

async function performTokenRefresh(): Promise<string> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    throw new Error("No refresh token available");
  }

  try {
    const response = await axios.post<RefreshResponse>(
      `${API_BASE_URL}/auth/refresh`,
      { refreshToken },
      { headers: { "Content-Type": "application/json" } }
    );

    const newAccessToken = response.data.data.accessToken;
    const newRefreshToken = response.data.data.refreshToken;

    setTokens(newAccessToken, newRefreshToken);
    return newAccessToken;
  } catch (error) {
    clearAuthState();
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
    throw error;
  }
}

axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      "X-Retry-Count"?: number;
    };

    if (!originalRequest) {
      return Promise.reject(error);
    }

    if (isAuthEndpoint(originalRequest.url)) {
      // Let login/register/refresh/logout failures bubble straight to the
      // caller so their own error handling (e.g. useLogin/useRegister) can
      // show the right message instead of triggering a silent redirect.
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      const retryCount = originalRequest["X-Retry-Count"] ?? 0;

      if (retryCount >= 1) {
        clearAuthState();
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }

      try {
        if (!refreshPromise) {
          refreshPromise = performTokenRefresh();
        }

        const newAccessToken = await refreshPromise;
        refreshPromise = null;

        originalRequest["X-Retry-Count"] = retryCount + 1;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        refreshPromise = null;
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);