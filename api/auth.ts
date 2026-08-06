// import { axiosInstance } from "./axios";
// import type { RegisterFormValues } from "@/schemas/register.schema";

// export interface RegisterResponse {
//   accessToken: string;
//   refreshToken: string;
// }

// export async function registerUser(
//   payload: RegisterFormValues
// ): Promise<RegisterResponse> {
//   const { data } = await axiosInstance.post<{
//     success: boolean;
//     statusCode: number;
//     data: RegisterResponse;
//     meta: { timestamp: string };
//   }>("/auth/register", payload);
  
//   return data.data;
// }

// export interface RefreshTokenRequest {
//   refreshToken: string;
// }

// export async function refreshAccessToken(
//   refreshToken: string
// ): Promise<RegisterResponse> {
//   const payload: RefreshTokenRequest = { refreshToken };
//   const { data } = await axiosInstance.post<{
//     success: boolean;
//     statusCode: number;
//     data: RegisterResponse;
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
