"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import {
  updateCurrentUser,
  getMyVisibilitySettings,
  updateMyVisibilitySettings,
  type UpdateUserPayload,
} from "@/lib/api/settings";
import {
  requestEmailVerification,
  confirmEmailVerification,
  requestPhoneVerification,
  confirmPhoneVerification,
} from "@/lib/api/verification";
import type { DashboardUser } from "@/hooks/useDashboardUser";
import type { UpdateVisibilitySettingsPayload } from "@/types/settings";

const VISIBILITY_KEY = ["my-visibility-settings"];
const DASHBOARD_USER_KEY = ["dashboard-user"];

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateUserPayload) => updateCurrentUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_USER_KEY });
    },
  });
}

export function useVisibilitySettings() {
  return useQuery({
    queryKey: VISIBILITY_KEY,
    queryFn: getMyVisibilitySettings,
  });
}

export function useUpdateVisibilitySettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateVisibilitySettingsPayload) =>
      updateMyVisibilitySettings(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: VISIBILITY_KEY });
    },
  });
}

/**
 * After a confirm call succeeds, re-fetch the signed-in user and check that
 * the backend now reports the field as verified. Only then does the mutation
 * resolve, so callers can move on (or show "Verified") knowing the fresh
 * user data agrees, instead of trusting the confirm response alone.
 */
async function refreshUserAndCheck(
  queryClient: QueryClient,
  field: "emailVerifiedAt" | "phoneVerifiedAt"
) {
  await queryClient.refetchQueries({ queryKey: DASHBOARD_USER_KEY });
  const user = queryClient.getQueryData<DashboardUser>(DASHBOARD_USER_KEY);
  if (!user?.[field]) {
    throw new Error(
      "We couldn't confirm your verification status. Please refresh the page and try again."
    );
  }
}

export function useRequestEmailVerification() {
  return useMutation({ mutationFn: requestEmailVerification });
}

export function useConfirmEmailVerification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      const result = await confirmEmailVerification(code);
      await refreshUserAndCheck(queryClient, "emailVerifiedAt");
      return result;
    },
  });
}

export function useRequestPhoneVerification() {
  return useMutation({ mutationFn: requestPhoneVerification });
}

export function useConfirmPhoneVerification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      const result = await confirmPhoneVerification(code);
      await refreshUserAndCheck(queryClient, "phoneVerifiedAt");
      return result;
    },
  });
}
