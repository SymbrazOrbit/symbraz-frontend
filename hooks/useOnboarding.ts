"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  createLearnerProfile,
  createTutorProfile,
  createEmployerProfile,
} from "@/lib/api/profiles";
import { setPrimaryRole } from "@/lib/api/auth";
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

      // Record which role is primary ON THE BACKEND, not just locally.
      // This is what future logins check to skip onboarding entirely,
      // without it every multi-role user gets sent back here forever.
      // First selected role wins as primary, this can be changed later
      // from account settings.
      await setPrimaryRole(selectedRoles[0]);

      return selectedRoles;
    },
    onSuccess: (selectedRoles) => {
      setOnboardingComplete(selectedRoles);
      const primaryRoute = getDashboardRoute(selectedRoles[0]);
      router.push(primaryRoute);
    },
  });
}
