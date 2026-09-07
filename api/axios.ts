// import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
// import { getAccessToken, getRefreshToken, setTokens, clearAuthState } from "@/lib/auth/token-storage";

// export const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://symbraz-api.onrender.com";

// export const axiosInstance = axios.create({
//   baseURL: API_BASE_URL,
//   headers: { "Content-Type": "application/json" },
// });

// interface RefreshResponse {
//   success: boolean;
//   statusCode: number;
//   data: {
//     accessToken: string;
//     refreshToken: string;
//   };
//   meta: { timestamp: string };
// }

// let refreshPromise: Promise<string> | null = null;

// async function performTokenRefresh(): Promise<string> {
//   const refreshToken = getRefreshToken();
//   if (!refreshToken) {
//     throw new Error("No refresh token available");
//   }

//   try {
//     const response = await axios.post<RefreshResponse>(
//       `${API_BASE_URL}/auth/refresh`,
//       { refreshToken },
//       { headers: { "Content-Type": "application/json" } }
//     );

//     const newAccessToken = response.data.data.accessToken;
//     const newRefreshToken = response.data.data.refreshToken;

//     setTokens(newAccessToken, newRefreshToken);
//     return newAccessToken;
//   } catch (error) {
//     clearAuthState();
//     if (typeof window !== "undefined") {
//       window.location.href = "/login";
//     }
//     throw error;
//   }
// }

// axiosInstance.interceptors.request.use((config) => {
//   const token = getAccessToken();
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError) => {
//     const originalRequest = error.config as InternalAxiosRequestConfig & {
//       "X-Retry-Count"?: number;
//     };

//     if (!originalRequest) {
//       return Promise.reject(error);
//     }

//     if (error.response?.status === 401) {
//       const retryCount = originalRequest["X-Retry-Count"] ?? 0;

//       if (retryCount >= 1) {
//         clearAuthState();
//         if (typeof window !== "undefined") {
//           window.location.href = "/login";
//         }
//         return Promise.reject(error);
//       }

//       try {
//         if (!refreshPromise) {
//           refreshPromise = performTokenRefresh();
//         }

//         const newAccessToken = await refreshPromise;
//         refreshPromise = null;

//         originalRequest["X-Retry-Count"] = retryCount + 1;
//         originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

//         return axiosInstance(originalRequest);
//       } catch (refreshError) {
//         refreshPromise = null;
//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );



import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { getAccessToken, getRefreshToken, setTokens, clearAuthState } from "@/lib/auth/token-storage";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://symbraz-api.onrender.com";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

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

  const response = await axios.post<RefreshResponse>(
    `${API_BASE_URL}/auth/refresh`,
    { refreshToken },
    { headers: { "Content-Type": "application/json" } }
  );

  const newAccessToken = response.data.data.accessToken;
  const newRefreshToken = response.data.data.refreshToken;

  setTokens(newAccessToken, newRefreshToken);
  return newAccessToken;
}

function forceLogoutRedirect() {
  clearAuthState();
  if (typeof window !== "undefined" && window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
}

axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  (config as InternalAxiosRequestConfig & { _tokenAtRequestTime?: string | null })._tokenAtRequestTime = token;
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      "X-Retry-Count"?: number;
      _tokenAtRequestTime?: string | null;
    };

    if (!originalRequest) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      const retryCount = originalRequest["X-Retry-Count"] ?? 0;

      // Snapshot which token this specific request was made with. If the
      // stored token has already changed by the time this 401 comes back
      // (e.g. a stale in-flight request from before a fresh login), this
      // failure is stale and must not be allowed to wipe the newer,
      // possibly-valid session that replaced it.
      const tokenAtRequestTime =
        originalRequest._tokenAtRequestTime ?? getAccessToken();
      const tokenIsStillCurrent = getAccessToken() === tokenAtRequestTime;

      if (retryCount >= 1 || !tokenIsStillCurrent) {
        if (tokenIsStillCurrent) {
          forceLogoutRedirect();
        }
        // If the token already changed, silently drop this stale failure,
        // the newer session is still valid and shouldn't be touched.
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
        // Only force logout if we're still the current session, a stale
        // request's failed refresh must not log out a newer valid session.
        if (getAccessToken() === tokenAtRequestTime) {
          forceLogoutRedirect();
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

