"use client";

import { useQuery } from "@tanstack/react-query";
import { getTutorProfile, getListingsForTutor } from "@/lib/api/tutors";

/**
 * Fetches a tutor's public profile (education, certifications, work
 * history, portfolio). There is no rating/review data - no reviews system
 * exists on the backend yet.
 */
export function useTutorDetail(tutorProfileId: string) {
  return useQuery({
    queryKey: ["tutor-detail", tutorProfileId],
    queryFn: () => getTutorProfile(tutorProfileId),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    enabled: !!tutorProfileId,
  });
}

/** Every published listing belonging to this tutor. */
export function useTutorListings(tutorProfileId: string) {
  return useQuery({
    queryKey: ["tutor-listings", tutorProfileId],
    queryFn: () => getListingsForTutor(tutorProfileId),
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    enabled: !!tutorProfileId,
  });
}