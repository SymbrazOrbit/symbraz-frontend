"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token-storage";
import { isValidRole } from "@/lib/dashboard-items";

type Role = "learner" | "tutor" | "employer";

interface UseAuthGuardOptions {
  requiredRole?: Role;
  redirectTo?: string;
}

export function useAuthGuard(options: UseAuthGuardOptions = {}) {
  const { requiredRole, redirectTo = "/login" } = options;
  const router = useRouter();

  useEffect(() => {
    const token = getAccessToken();

    if (!token) {
      router.push(redirectTo);
      return;
    }

    if (requiredRole && isValidRole(requiredRole)) {
      try {
        const decoded = JSON.parse(atob(token.split(".")[1]));
        const userRoles = decoded.roles || [];

        if (!userRoles.includes(requiredRole)) {
          router.push("/login");
        }
      } catch (error) {
        router.push(redirectTo);
      }
    }
  }, [requiredRole, redirectTo, router]);
}
