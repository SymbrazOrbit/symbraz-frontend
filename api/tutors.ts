import { axiosInstance } from "./axios";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";
import type { TutorProfile, TutorSearchResponse } from "@/types/tutor";

/**
 * Search and browse tutors with filters and pagination
 * TODO: Confirm actual endpoint path and query parameter names with backend
 */
export async function searchTutors(
  params: MarketplaceSearchParams
): Promise<TutorSearchResponse> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: TutorSearchResponse;
    meta: { timestamp: string };
  }>("/tutors/search", { params });

  return data.data;
}

/**
 * Fetch a single tutor's full profile
 * TODO: Confirm actual endpoint path with backend
 */
export async function getTutorProfile(
  tutorId: string
): Promise<TutorProfile> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: TutorProfile;
    meta: { timestamp: string };
  }>(`/tutors/${tutorId}`);

  return data.data;
}
