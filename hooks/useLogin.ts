"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginUser, getCurrentUser } from "@/api/auth";
import { setTokens } from "@/lib/auth/token-storage";
import { clearOnboarding } from "@/lib/onboarding-storage";
import type { LoginFormValues } from "@/schemas/login.schema";

export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: Omit<LoginFormValues, "rememberMe">) => {
      const tokens = await loginUser(payload);
      return tokens;
    },
    onSuccess: async (tokens) => {
      // Store tokens FIRST - this updates the Authorization header in axios
      setTokens(tokens.accessToken, tokens.refreshToken);

      try {
        // NOW fetch user with fresh Authorization header from setTokens()
        const user = await getCurrentUser();

        // Clear old onboarding state from any previous session
        clearOnboarding();

        // Redirect based on number of roles
        if (!user || user.roles.length === 0) {
          // No roles - go to onboarding to select one
          router.push("/onboarding");
        } else if (user.roles.length === 1) {
          // Single role - go directly to that dashboard
          router.push(`/${user.roles[0]}/dashboard`);
        } else if (user.roles.length > 1) {
          // Multiple roles - go to onboarding to select primary role
          router.push("/onboarding");
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        
        // Fallback: redirect to learner dashboard
        // User can switch roles later from dashboard role switcher
        router.push("/learner/dashboard");
      }
    },
  });
}