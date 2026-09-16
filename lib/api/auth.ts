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

/**
 * Sets which of the current user's roles is primary, this is what
 * useLogin checks to decide where to redirect a returning multi-role
 * user, instead of always sending them back to onboarding.
 * Backend: PATCH /users/me/primary-role
 * Note: the role must already exist in the user's roles array (i.e. the
 * corresponding profile must already have been created), otherwise the
 * backend returns 400.
 */
export async function setPrimaryRole(
  role: "learner" | "tutor" | "employer"
): Promise<void> {
  await axiosInstance.patch("/users/me/primary-role", { role });
}
