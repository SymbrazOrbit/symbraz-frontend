"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { registerUser } from "@/api/auth";
import { setTokens } from "@/lib/auth/token-storage";
import type { RegisterFormValues } from "@/schemas/register.schema";

/**
 * Confirmed backend behavior: registration returns tokens immediately, with
 * no email verification and no login redirect. The user is treated as
 * authenticated on success and sent straight into onboarding (role
 * selection happens there, not here — see PROJECT_UPDATE notes).
 */
export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: RegisterFormValues) => registerUser(payload),
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken);
      router.push("/onboarding");
    },
  });
}
