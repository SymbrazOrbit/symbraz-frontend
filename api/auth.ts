import { axiosInstance } from "./axios";
import type { RegisterFormValues } from "@/schemas/register.schema";

export interface RegisterResponse {
  accessToken: string;
  refreshToken: string;
}

export async function registerUser(
  payload: RegisterFormValues
): Promise<RegisterResponse> {
  const { data } = await axiosInstance.post<{
    success: boolean;
    statusCode: number;
    data: RegisterResponse;
    meta: { timestamp: string };
  }>("/auth/register", payload);
  
  return data.data;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export async function refreshAccessToken(
  refreshToken: string
): Promise<RegisterResponse> {
  const payload: RefreshTokenRequest = { refreshToken };
  const { data } = await axiosInstance.post<{
    success: boolean;
    statusCode: number;
    data: RegisterResponse;
    meta: { timestamp: string };
  }>("/auth/refresh", payload);
  
  return data.data;
}
