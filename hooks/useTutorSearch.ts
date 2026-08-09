// "use client";

// import { useQuery } from "@tanstack/react-query";
// import { searchTutors } from "@/api/tutors";
// import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";

// export function useTutorSearch(params: MarketplaceSearchParams) {
//   return useQuery({
//     queryKey: ["tutors-search", params],
//     queryFn: () => searchTutors(params),
//     staleTime: 5 * 60 * 1000, // 5 minutes
//     gcTime: 10 * 60 * 1000, // 10 minutes
//     enabled: true,
//   });
// }

"use client";

import { useQuery } from "@tanstack/react-query";
import { getMockSearchTutorsResponse } from "@/lib/mock-data/tutors";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";

// TODO: Replace mock data with real API call to searchTutors(params)
function mockSearchTutors(params: MarketplaceSearchParams) {
  const response = getMockSearchTutorsResponse(params.page, params.limit);
  return {
    tutors: response.data.tutors,
    total: response.data.meta.total,
    page: response.data.meta.page,
    limit: response.data.meta.limit,
    hasMore: response.data.meta.page < response.data.meta.pages,
  };
}

export function useTutorSearch(params: MarketplaceSearchParams) {
  return useQuery({
    queryKey: ["tutors-search", params],
    queryFn: () => mockSearchTutors(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    enabled: true,
  });
}

