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

import { setTokens } from "@/lib/auth/token-storage";

type Role = "learner" | "tutor" | "employer";

export function useOnboarding() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (selectedRoles: Role[]) => {
      let latestTokens: {
        accessToken: string;
        refreshToken: string;
      } | null = null;

      if (selectedRoles.includes("learner")) {
        latestTokens = await createLearnerProfile();
      }

      if (selectedRoles.includes("tutor")) {
        latestTokens = await createTutorProfile();
      }

      if (selectedRoles.includes("employer")) {
        latestTokens = await createEmployerProfile();
      }

      if (latestTokens) {
        setTokens(latestTokens.accessToken, latestTokens.refreshToken);
      }

      return selectedRoles;
    },
    onSuccess: (selectedRoles) => {
      setOnboardingComplete(selectedRoles);
      const primaryRoute = getDashboardRoute(selectedRoles[0]);
      router.push(primaryRoute);
    },
  });
}
