"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/api/auth";
import { setTokens } from "@/lib/auth/token-storage";
import { clearOnboarding } from "@/lib/onboarding-storage";
import type { RegisterFormValues } from "@/schemas/register.schema";

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: RegisterFormValues) => registerUser(payload),
    onSuccess: (data) => {
      clearOnboarding();
      
      setTokens(data.accessToken, data.refreshToken);
      router.push("/onboarding");
    },
  });
}
