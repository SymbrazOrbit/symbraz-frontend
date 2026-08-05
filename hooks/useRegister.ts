"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { registerUser } from "@/api/auth";
import { setTokens } from "@/lib/auth/token-storage";
import type { RegisterFormValues } from "@/schemas/register.schema";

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
