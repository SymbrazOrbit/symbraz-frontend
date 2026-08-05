"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  createLearnerProfile,
  createTutorProfile,
  createEmployerProfile,
} from "@/api/profiles";
import {
  setOnboardingComplete,
  getDashboardRoute,
} from "@/lib/onboarding-storage";

type Role = "learner" | "tutor" | "employer";

export function useOnboarding() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (selectedRoles: Role[]) => {
      // Map selected roles to their API calls
      const calls: Promise<void>[] = [];

      if (selectedRoles.includes("learner")) {
        calls.push(createLearnerProfile());
      }
      if (selectedRoles.includes("tutor")) {
        calls.push(createTutorProfile());
      }
      if (selectedRoles.includes("employer")) {
        calls.push(createEmployerProfile());
      }

      await Promise.all(calls);

      return selectedRoles;
    },
    onSuccess: (selectedRoles) => {
      setOnboardingComplete(selectedRoles);
      const primaryRoute = getDashboardRoute(selectedRoles[0]);
      router.push(primaryRoute);
    },
  });
}
