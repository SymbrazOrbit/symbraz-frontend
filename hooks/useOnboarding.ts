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

/**
 * Calls all selected profile endpoints in parallel via Promise.all().
 * If any fail, the entire mutation fails (all-or-nothing).
 * On success, stores roles to localStorage and navigates to the primary role's dashboard.
 */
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

      // Fire all calls in parallel; if any fail, the whole mutation fails
      await Promise.all(calls);

      return selectedRoles;
    },
    onSuccess: (selectedRoles) => {
      // Store completion data and redirect to primary role's dashboard
      setOnboardingComplete(selectedRoles);
      const primaryRoute = getDashboardRoute(selectedRoles[0]);
      router.push(primaryRoute);
    },
  });
}
