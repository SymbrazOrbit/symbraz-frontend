import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { TutorProfileSummary } from "@/types/kyc";
import type { EmployerProfileFull, UpdateEmployerProfilePayload } from "@/types/employer-profile";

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

/**
 * Backend: GET /employer-profiles/me
 * Returns employer profile data for the authenticated user
 */
export async function getMyEmployerProfile(): Promise<EmployerProfileFull> {
  const { data } = await axiosInstance.get("/employer-profiles/me");
  return unwrapResponse<EmployerProfileFull>(data);
}

/**
 * Backend: PATCH /employer-profiles/me
 * Updates employer profile with new data
 */
export async function updateMyEmployerProfile(
  payload: UpdateEmployerProfilePayload
): Promise<EmployerProfileFull> {
  const { data } = await axiosInstance.patch("/employer-profiles/me", payload);
  return unwrapResponse<EmployerProfileFull>(data);
}
