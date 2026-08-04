import axios from "axios";
import { getAccessToken } from "@/lib/auth/token-storage";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://symbraz-api.onrender.com";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intentionally left as a pass-through for now. This is the hook point for
// automatic refresh-token handling once the backend confirms a refresh
// endpoint — not implemented here since guessing at that contract would be
// worse than leaving it explicit.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);
