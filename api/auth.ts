import { axiosInstance } from "./axios";
import type { RegisterFormValues } from "@/schemas/register.schema";

export interface RegisterResponse {
  accessToken: string;
  refreshToken: string;
}

export async function registerUser(
  payload: RegisterFormValues
): Promise<RegisterResponse> {
  const { data } = await axiosInstance.post<RegisterResponse>(
    "/auth/register",
    payload
  );
  return data;
}
