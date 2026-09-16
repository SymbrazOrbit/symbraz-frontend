"use client";

import { useQuery } from "@tanstack/react-query";
import { searchServiceListings } from "@/lib/api/tutors";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";

export function useTutorSearch(params: MarketplaceSearchParams) {
  return useQuery({
    queryKey: ["tutors-search", params],
    queryFn: () => searchServiceListings(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}