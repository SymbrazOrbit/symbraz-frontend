"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token-storage";

interface UseAuthGuardOptions {
  redirectTo?: string;
}

/**
 * Basic client-side auth guard. Only checks for access token presence.
 * Role validation must happen server-side or after fetching /users/me,
 * since the JWT may be stale (issued before role selection in onboarding).
 */
export function useAuthGuard(options: UseAuthGuardOptions = {}) {
  const { redirectTo = "/login" } = options;
  const router = useRouter();

  useEffect(() => {
    const token = getAccessToken();

    if (!token) {
      router.push(redirectTo);
    }
  }, [redirectTo, router]);
}
