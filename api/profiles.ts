import { axiosInstance } from "./axios";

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