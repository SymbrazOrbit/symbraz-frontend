import { axiosInstance } from "./axios";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";
import type {
  TutorProfile,
  TutorSearchResponse,
  TutorDetailProfile,
  TutorReviewsResponse,
  PortfolioItem,
  TutorAvailability,
} from "@/types/tutor";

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
): Promise<TutorDetailProfile> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: TutorDetailProfile;
    meta: { timestamp: string };
  }>(`/tutors/${tutorId}`);

  return data.data;
}

/**
 * Fetch reviews for a tutor with pagination
 * TODO: Confirm actual endpoint path and query parameter names with backend
 */
export async function getTutorReviews(
  tutorId: string,
  page: number = 1,
  limit: number = 10,
  sortBy: "recent" | "highest" | "helpful" = "recent"
): Promise<TutorReviewsResponse> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: TutorReviewsResponse;
    meta: { timestamp: string };
  }>(`/tutors/${tutorId}/reviews`, {
    params: { page, limit, sortBy },
  });

  return data.data;
}

/**
 * Fetch portfolio items for a tutor
 * TODO: Confirm actual endpoint path with backend
 */
export async function getTutorPortfolio(
  tutorId: string
): Promise<PortfolioItem[]> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: PortfolioItem[];
    meta: { timestamp: string };
  }>(`/tutors/${tutorId}/portfolio`);

  return data.data;
}

/**
 * Fetch tutor's availability for the next 7 days
 * TODO: Confirm actual endpoint path with backend
 */
export async function getTutorAvailability(
  tutorId: string
): Promise<TutorAvailability[]> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: TutorAvailability[];
    meta: { timestamp: string };
  }>(`/tutors/${tutorId}/availability`);

  return data.data;
}
