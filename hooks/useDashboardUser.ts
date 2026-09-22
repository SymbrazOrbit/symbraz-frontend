"use client";

import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/api/axios";

export interface DashboardUser {
  id: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  phone: string;
  photoUrl: string | null;
  roles: ("learner" | "tutor" | "employer")[];
  primaryRole: "learner" | "tutor" | "employer" | null;
  country?: string;
  state?: string;
  city?: string;
  timezone?: string;
  preferredLanguage?: string;
  emailVerifiedAt: string | null;
  phoneVerifiedAt: string | null;
  createdAt: string;
}

async function fetchCurrentUser(): Promise<DashboardUser> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: DashboardUser;
    meta: { timestamp: string };
  }>("/users/me");

  return data.data;
}

export function useDashboardUser() {
  return useQuery({
    queryKey: ["dashboard-user"],
    queryFn: fetchCurrentUser,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000,  // 10 minutes (formerly cacheTime)
    retry: 1,
  });
}
