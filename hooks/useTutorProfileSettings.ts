"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMyTutorProfileFull, updateMyTutorProfileFull } from "@/lib/api/tutor-profile";
import type { UpdateTutorProfilePayload } from "@/types/tutor-profile";

const TUTOR_PROFILE_FULL_KEY = ["my-tutor-profile-full"];

export function useTutorProfileFull() {
  return useQuery({
    queryKey: TUTOR_PROFILE_FULL_KEY,
    queryFn: getMyTutorProfileFull,
  });
}

export function useUpdateTutorProfileFull() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateTutorProfilePayload) =>
      updateMyTutorProfileFull(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TUTOR_PROFILE_FULL_KEY });
      // The dashboard's KYC banner and the verification page both read
      // kycStatus off the profile too, keep them in sync.
      queryClient.invalidateQueries({ queryKey: ["my-tutor-profile"] });
    },
  });
}
