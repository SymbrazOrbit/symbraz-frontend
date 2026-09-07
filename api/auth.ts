// import { axiosInstance } from "./axios";
// import type { RegisterFormValues } from "@/schemas/register.schema";
// import type { LoginFormValues } from "@/schemas/login.schema";

// export interface AuthResponse {
//   accessToken: string;
//   refreshToken: string;
// }

// export async function registerUser(
//   payload: RegisterFormValues
// ): Promise<AuthResponse> {
//   const { data } = await axiosInstance.post<{
//     success: boolean;
//     statusCode: number;
//     data: AuthResponse;
//     meta: { timestamp: string };
//   }>("/auth/register", payload);
  
//   return data.data;
// }

// export async function loginUser(
//   payload: Omit<LoginFormValues, "rememberMe">
// ): Promise<AuthResponse> {
//   const { data } = await axiosInstance.post<{
//     success: boolean;
//     statusCode: number;
//     data: AuthResponse;
//     meta: { timestamp: string };
//   }>("/auth/login", payload);
  
//   return data.data;
// }

// export interface RefreshTokenRequest {
//   refreshToken: string;
// }

// export async function refreshAccessToken(
//   refreshToken: string
// ): Promise<AuthResponse> {
//   const payload: RefreshTokenRequest = { refreshToken };
//   const { data } = await axiosInstance.post<{
//     success: boolean;
//     statusCode: number;
//     data: AuthResponse;
//     meta: { timestamp: string };
//   }>("/auth/refresh", payload);
  
//   return data.data;
// }


import { axiosInstance } from "./axios";
import type { RegisterFormValues } from "@/schemas/register.schema";
import type { LoginFormValues } from "@/schemas/login.schema";

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export interface DashboardUser {
  id: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  phone: string;
  photoUrl: string | null;
  roles: ("learner" | "tutor" | "employer")[];
  primaryRole: "learner" | "tutor" | "employer" | null;
  country?: string;
  state?: string;
  city?: string;
  timezone?: string;
  preferredLanguage?: string;
  createdAt: string;
}

export async function registerUser(
  payload: RegisterFormValues
): Promise<AuthResponse> {
  const { data } = await axiosInstance.post<{
    success: boolean;
    statusCode: number;
    data: AuthResponse;
    meta: { timestamp: string };
  }>("/auth/register", payload);
  
  return data.data;
}

export async function loginUser(
  payload: Omit<LoginFormValues, "rememberMe">
): Promise<AuthResponse> {
  const { data } = await axiosInstance.post<{
    success: boolean;
    statusCode: number;
    data: AuthResponse;
    meta: { timestamp: string };
  }>("/auth/login", payload);
  
  return data.data;
}

/**
 * Fetch current authenticated user
 * IMPORTANT: Call this AFTER setTokens() so Authorization header is set
 */
export async function getCurrentUser(): Promise<DashboardUser> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: DashboardUser;
    meta: { timestamp: string };
  }>("/users/me");
  
  return data.data;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export async function refreshAccessToken(
  refreshToken: string
): Promise<AuthResponse> {
  const payload: RefreshTokenRequest = { refreshToken };
  const { data } = await axiosInstance.post<{
    success: boolean;
    statusCode: number;
    data: AuthResponse;
    meta: { timestamp: string };
  }>("/auth/refresh", payload);
  
  return data.data;
}
