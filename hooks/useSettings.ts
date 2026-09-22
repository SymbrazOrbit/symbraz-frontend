"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

export function useRequestEmailVerification() {
  return useMutation({ mutationFn: requestEmailVerification });
}

export function useConfirmEmailVerification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (code: string) => confirmEmailVerification(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_USER_KEY });
    },
  });
}

export function useRequestPhoneVerification() {
  return useMutation({ mutationFn: requestPhoneVerification });
}

export function useConfirmPhoneVerification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (code: string) => confirmPhoneVerification(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_USER_KEY });
    },
  });
}
