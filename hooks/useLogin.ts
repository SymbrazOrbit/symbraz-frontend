"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginUser } from "@/api/auth";
import { setTokens } from "@/lib/auth/token-storage";
import { clearOnboarding } from "@/lib/onboarding-storage";
import { useDashboardUser } from "./useDashboardUser";
import type { LoginFormValues } from "@/schemas/login.schema";

export function useLogin() {
  const router = useRouter();
  const { refetch: refetchUser } = useDashboardUser();

  return useMutation({
    mutationFn: async (payload: Omit<LoginFormValues, "rememberMe">) => {
      const tokens = await loginUser(payload);
      return tokens;
    },
    onSuccess: async (tokens) => {
      // Store tokens
      setTokens(tokens.accessToken, tokens.refreshToken);

      // Fetch user data to determine redirect destination
      try {
        const { data: user } = await refetchUser();

        if (!user) {
          router.push("/");
          return;
        }

        // Clear old onboarding state from any previous session
        clearOnboarding();

        // Redirect based on role count
        if (user.roles.length === 1) {
          router.push(`/${user.roles[0]}/dashboard`);
        } else if (user.roles.length > 1) {
          router.push("/onboarding");
        } else {
          router.push("/");
        }
      } catch (error) {
        router.push("/");
      }
    },
  });
}
