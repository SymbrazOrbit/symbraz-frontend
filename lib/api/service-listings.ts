import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type {
  CreateServiceListingPayload,
  UpdateServiceListingPayload,
  ServiceListing,
  ListingSearchParams,
} from "@/types/service-listing";

/**
 * Confirmed live in the backend (tag: "Learning Marketplace").
 * Note: Swagger documents these as raw payloads, but the live API may wrap
 * them in the standard envelope, unwrapResponse() handles either shape.
 */

export async function createServiceListing(
  payload: CreateServiceListingPayload
): Promise<ServiceListing> {
  const { data } = await axiosInstance.post("/service-listings", payload);
  return unwrapResponse<ServiceListing>(data);
}

export async function updateServiceListing(
  id: string,
  payload: UpdateServiceListingPayload
): Promise<ServiceListing> {
  const { data } = await axiosInstance.patch(
    `/service-listings/${id}`,
    payload
  );
  return unwrapResponse<ServiceListing>(data);
}

export async function getServiceListing(id: string): Promise<ServiceListing> {
  const { data } = await axiosInstance.get(`/service-listings/${id}`);
  return unwrapResponse<ServiceListing>(data);
}

export async function publishServiceListing(id: string): Promise<ServiceListing> {
  const { data } = await axiosInstance.patch(`/service-listings/${id}/publish`);
  return unwrapResponse<ServiceListing>(data);
}

export async function archiveServiceListing(id: string): Promise<ServiceListing> {
  const { data } = await axiosInstance.patch(`/service-listings/${id}/archive`);
  return unwrapResponse<ServiceListing>(data);
}

/** List the caller's own listings, any status (draft/published/archived). */
export async function getMyServiceListings(): Promise<ServiceListing[]> {
  const { data } = await axiosInstance.get("/service-listings/me");
  return unwrapResponse<ServiceListing[]>(data);
}

/** Search published listings only, publicly bookable. */
export async function searchServiceListings(
  params: ListingSearchParams
): Promise<ServiceListing[]> {
  const { data } = await axiosInstance.get("/service-listings", { params });
  return unwrapResponse<ServiceListing[]>(data);
}
