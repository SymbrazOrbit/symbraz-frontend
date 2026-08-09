// "use client";

// import { useQuery } from "@tanstack/react-query";
// import {
//   getTutorProfile,
//   getTutorReviews,
//   getTutorPortfolio,
//   getTutorAvailability,
// } from "@/api/tutors";

// export function useTutorDetail(tutorId: string) {
//   return useQuery({
//     queryKey: ["tutor-detail", tutorId],
//     queryFn: () => getTutorProfile(tutorId),
//     staleTime: 10 * 60 * 1000, // 10 minutes
//     gcTime: 30 * 60 * 1000, // 30 minutes
//     enabled: !!tutorId,
//   });
// }

// export function useTutorReviews(
//   tutorId: string,
//   page: number = 1,
//   sortBy: "recent" | "highest" | "helpful" = "recent"
// ) {
//   return useQuery({
//     queryKey: ["tutor-reviews", tutorId, page, sortBy],
//     queryFn: () => getTutorReviews(tutorId, page, 10, sortBy),
//     staleTime: 5 * 60 * 1000,
//     gcTime: 15 * 60 * 1000,
//     enabled: !!tutorId,
//   });
// }

// export function useTutorPortfolio(tutorId: string) {
//   return useQuery({
//     queryKey: ["tutor-portfolio", tutorId],
//     queryFn: () => getTutorPortfolio(tutorId),
//     staleTime: 10 * 60 * 1000,
//     gcTime: 30 * 60 * 1000,
//     enabled: !!tutorId,
//   });
// }

// export function useTutorAvailability(tutorId: string) {
//   return useQuery({
//     queryKey: ["tutor-availability", tutorId],
//     queryFn: () => getTutorAvailability(tutorId),
//     staleTime: 2 * 60 * 1000, // 2 minutes (availability changes frequently)
//     gcTime: 10 * 60 * 1000,
//     enabled: !!tutorId,
//   });
// }


"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getMockTutorDetailResponse,
  getMockReviewsResponse,
  getMockPortfolioResponse,
  getMockAvailabilityResponse,
} from "@/lib/mock-data";

// TODO: Replace mock data functions with real API calls
// import { getTutorProfile, getTutorReviews, getTutorPortfolio, getTutorAvailability } from "@/api/tutors";

export function useTutorDetail(tutorId: string) {
  return useQuery({
    queryKey: ["tutor-detail", tutorId],
    queryFn: () => {
      const response = getMockTutorDetailResponse(tutorId);
      return response?.data || null;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    enabled: !!tutorId,
  });
}

export function useTutorReviews(
  tutorId: string,
  page: number = 1,
  sortBy: "recent" | "highest" | "helpful" = "recent"
) {
  return useQuery({
    queryKey: ["tutor-reviews", tutorId, page, sortBy],
    queryFn: () => {
      const response = getMockReviewsResponse(tutorId, page, 10);
      return response.data.reviews;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    enabled: !!tutorId,
  });
}

export function useTutorPortfolio(tutorId: string) {
  return useQuery({
    queryKey: ["tutor-portfolio", tutorId],
    queryFn: () => {
      const response = getMockPortfolioResponse(tutorId);
      return response.data.items;
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    enabled: !!tutorId,
  });
}

export function useTutorAvailability(tutorId: string) {
  return useQuery({
    queryKey: ["tutor-availability", tutorId],
    queryFn: () => {
      const response = getMockAvailabilityResponse();
      return response.data.availability;
    },
    staleTime: 2 * 60 * 1000, // 2 minutes (availability changes frequently)
    gcTime: 10 * 60 * 1000,
    enabled: !!tutorId,
  });
}
