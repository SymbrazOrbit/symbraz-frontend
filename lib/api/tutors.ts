import { axiosInstance } from "./axios";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";
import type {
  ServiceListingSearchResponse,
  ServiceListingSearchItem,
  TutorPublicProfile,
  AvailabilityResponse,
} from "@/types/tutor";

// Single-object responses: { success, statusCode, data: <object>, meta: { timestamp } }
interface ApiEnvelope<T> {
  success: boolean;
  statusCode: number;
  data: T;
  meta: { timestamp: string };
}

// List/paginated responses: { success, statusCode, data: <array>, meta: { total, page, limit, pages, ... } }
interface PaginatedEnvelope<T> {
  success: boolean;
  statusCode: number;
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

/**
 * Search published, KYC-verified tutors' service listings.
 * Backend: GET /service-listings
 */
export async function searchServiceListings(
  params: MarketplaceSearchParams,
): Promise<ServiceListingSearchResponse> {
  const { data } = await axiosInstance.get<
    PaginatedEnvelope<ServiceListingSearchItem>
  >("/service-listings", { params });

  return {
    items: data.data,
    total: data.meta.total,
    page: data.meta.page,
    limit: data.meta.limit,
    pages: data.meta.pages,
  };
}

/**
 * Fetch a single service listing (what the learner is actually booking).
 * Backend: GET /service-listings/:id
 */
export async function getServiceListing(
  listingId: string,
): Promise<ServiceListingSearchItem> {
  const { data } = await axiosInstance.get<
    ApiEnvelope<ServiceListingSearchItem>
  >(`/service-listings/${listingId}`);

  return data.data;
}

/**
 * Fetch every published listing belonging to one tutor profile, used by the
 * tutor detail page and the booking page (which needs a listing id, not
 * just a tutor id, to create a booking).
 * Backend: GET /service-listings?tutorProfileId=...
 *
 * This hits the same paginated search endpoint as searchServiceListings, so
 * it has the same flat-array-plus-meta response shape - not a nested
 * { items, total, ... } object.
 */
export async function getListingsForTutor(
  tutorProfileId: string,
): Promise<ServiceListingSearchItem[]> {
  const { data } = await axiosInstance.get<
    PaginatedEnvelope<ServiceListingSearchItem>
  >("/service-listings", { params: { tutorProfileId, limit: 50 } });

  return data.data;
}

/**
 * Fetch a tutor's public profile (education, certifications, work history,
 * portfolio). No rating/review data - there is no reviews system on the
 * backend yet.
 * Backend: GET /tutor-profiles/:id/full
 */
export async function getTutorProfile(
  tutorProfileId: string,
): Promise<TutorPublicProfile> {
  const { data } = await axiosInstance.get<ApiEnvelope<TutorPublicProfile>>(
    `/tutor-profiles/${tutorProfileId}/full`,
  );

  return data.data;
}

/**
 * Fetch open booking slots for a listing on a given date, derived from the
 * tutor's weekly schedule minus their existing bookings that day.
 * Backend: GET /service-listings/:id/availability
 */
export async function getListingAvailability(
  listingId: string,
  date: string,
  durationMinutes = 60,
): Promise<AvailabilityResponse> {
  const { data } = await axiosInstance.get<ApiEnvelope<AvailabilityResponse>>(
    `/service-listings/${listingId}/availability`,
    { params: { date, durationMinutes } },
  );

  return data.data;
}