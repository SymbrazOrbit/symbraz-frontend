"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createServiceListing,
  updateServiceListing,
  publishServiceListing,
  archiveServiceListing,
  getMyServiceListings,
  getServiceListing,
} from "@/lib/api/service-listings";
import type {
  CreateServiceListingPayload,
  UpdateServiceListingPayload,
} from "@/types/service-listing";

const MY_LISTINGS_KEY = ["my-service-listings"];

export function useMyListings() {
  return useQuery({
    queryKey: MY_LISTINGS_KEY,
    queryFn: getMyServiceListings,
  });
}

export function useServiceListing(id: string) {
  return useQuery({
    queryKey: ["service-listing", id],
    queryFn: () => getServiceListing(id),
    enabled: !!id,
  });
}

export function useCreateListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateServiceListingPayload) =>
      createServiceListing(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_LISTINGS_KEY });
    },
  });
}

export function useUpdateListing(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateServiceListingPayload) =>
      updateServiceListing(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_LISTINGS_KEY });
      queryClient.invalidateQueries({ queryKey: ["service-listing", id] });
    },
  });
}

export function usePublishListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => publishServiceListing(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_LISTINGS_KEY });
    },
  });
}

export function useArchiveListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => archiveServiceListing(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_LISTINGS_KEY });
    },
  });
}
