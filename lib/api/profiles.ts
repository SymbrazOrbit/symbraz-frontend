import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { TutorProfileSummary } from "@/types/kyc";

export interface ProfileResponse {
  profile: unknown;
  accessToken: string;
  refreshToken: string;
}

interface ApiResponse {
  success: boolean;
  statusCode: number;
  data: ProfileResponse;
  meta: {
    timestamp: string;
  };
}

export async function createLearnerProfile(): Promise<ProfileResponse> {
  const { data } = await axiosInstance.post<ApiResponse>(
    "/learner-profiles/me"
  );

  return data.data;
}

export async function createTutorProfile(): Promise<ProfileResponse> {
  const { data } = await axiosInstance.post<ApiResponse>(
    "/tutor-profiles/me"
  );

  return data.data;
}

export async function createEmployerProfile(): Promise<ProfileResponse> {
  const { data } = await axiosInstance.post<ApiResponse>(
    "/employer-profiles/me"
  );

  return data.data;
}

/**
 * Backend: GET /tutor-profiles/me
 * Returns top-level tutor profile fields only (no nested education/certs/
 * portfolio arrays, those have their own list endpoints).
 */
export async function getMyTutorProfile(): Promise<TutorProfileSummary> {
  const { data } = await axiosInstance.get("/tutor-profiles/me");
  return unwrapResponse<TutorProfileSummary>(data);
}