"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMyLearnerProfile, updateMyLearnerProfile } from "@/lib/api/learner-profile";
import type { UpdateLearnerProfilePayload } from "@/types/learner-profile";

const LEARNER_PROFILE_KEY = ["my-learner-profile"];

export function useLearnerProfile() {
  return useQuery({
    queryKey: LEARNER_PROFILE_KEY,
    queryFn: getMyLearnerProfile,
  });
}

export function useUpdateLearnerProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateLearnerProfilePayload) =>
      updateMyLearnerProfile(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEARNER_PROFILE_KEY });
    },
  });
}