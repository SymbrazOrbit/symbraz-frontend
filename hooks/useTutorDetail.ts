"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getTutorProfile,
  getTutorReviews,
  getTutorPortfolio,
  getTutorAvailability,
} from "@/api/tutors";

export function useTutorDetail(tutorId: string) {
  return useQuery({
    queryKey: ["tutor-detail", tutorId],
    queryFn: () => getTutorProfile(tutorId),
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
    queryFn: () => getTutorReviews(tutorId, page, 10, sortBy),
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    enabled: !!tutorId,
  });
}

export function useTutorPortfolio(tutorId: string) {
  return useQuery({
    queryKey: ["tutor-portfolio", tutorId],
    queryFn: () => getTutorPortfolio(tutorId),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    enabled: !!tutorId,
  });
}

export function useTutorAvailability(tutorId: string) {
  return useQuery({
    queryKey: ["tutor-availability", tutorId],
    queryFn: () => getTutorAvailability(tutorId),
    staleTime: 2 * 60 * 1000, // 2 minutes (availability changes frequently)
    gcTime: 10 * 60 * 1000,
    enabled: !!tutorId,
  });
}
