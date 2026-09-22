"use client";

import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAccessToken } from "@/lib/auth/token-storage";
import { unwrapResponse } from "@/lib/api/unwrap";
import {
  createOpportunity,
  updateOpportunity,
  publishOpportunity,
  closeOpportunity,
  listMyOpportunities,
  getOpportunity,
  listProposalsForOpportunity,
  shortlistProposal,
  rejectProposal,
  requestProposalRevision,
  submitProposal,
  requestEmailVerification,
  confirmEmailVerification,
  requestPhoneVerification,
  confirmPhoneVerification,
} from "@/lib/api/opportunities";
import type {
  CreateOpportunityPayload,
  UpdateOpportunityPayload,
  CreateProposalPayload,
  VerifyCodePayload,
  Proposal,
} from "@/types/opportunity";

const MY_OPPORTUNITIES_KEY = ["my-opportunities"];

export function useMyOpportunities() {
  return useQuery({
    queryKey: MY_OPPORTUNITIES_KEY,
    queryFn: listMyOpportunities,
  });
}

export function useOpportunity(id: string) {
  return useQuery({
    queryKey: ["opportunity", id],
    queryFn: () => getOpportunity(id),
    enabled: !!id,
  });
}

export function useCreateOpportunity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateOpportunityPayload) => createOpportunity(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_OPPORTUNITIES_KEY });
    },
  });
}

export function useUpdateOpportunity(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateOpportunityPayload) => updateOpportunity(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_OPPORTUNITIES_KEY });
      queryClient.invalidateQueries({ queryKey: ["opportunity", id] });
    },
  });
}

export function usePublishOpportunity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => publishOpportunity(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_OPPORTUNITIES_KEY });
    },
  });
}

export function useCloseOpportunity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => closeOpportunity(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_OPPORTUNITIES_KEY });
    },
  });
}



export function useShortlistProposalAny() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => shortlistProposal(id),
    onSuccess: () => {
      // Invalidate all proposal-related queries
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals"] });
    },
  });
}

export function useRejectProposalAny() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => rejectProposal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals"] });
    },
  });
}

export function useRequestProposalRevisionAny() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => requestProposalRevision(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals"] });
    },
  });
}

export function useAcceptProposalAny() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE || "https://symbraz-api.onrender.com";
      const token = getAccessToken();
      const response = await fetch(`${apiBase}/proposals/${id}/accept`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) throw new Error("Failed to accept proposal");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals"] });
    },
  });
}

export function useAcceptProposal(opportunityId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE || "https://symbraz-api.onrender.com";
      const token = getAccessToken();
      const response = await fetch(`${apiBase}/proposals/${id}/accept`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) throw new Error("Failed to accept proposal");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals", opportunityId] });
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
    },
  });
}


export function useProposalsMe() {
  const token = getAccessToken();

  return useQuery<Proposal[]>({
    queryKey: ["proposals-me"],
    queryFn: async () => {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE || "https://symbraz-api.onrender.com";
      const response = await fetch(`${apiBase}/proposals/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) throw new Error("Failed to fetch proposals");
      const result = await response.json();
      return unwrapResponse(result);
    },
    enabled: !!token,
  });
}

export function useProposalsForOpportunity(opportunityId: string) {
  return useQuery({
    queryKey: ["opportunity-proposals", opportunityId],
    queryFn: () => listProposalsForOpportunity(opportunityId),
    enabled: !!opportunityId,
  });
}

export function useShortlistProposal(opportunityId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => shortlistProposal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals", opportunityId] });
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
    },
  });
}

export function useRejectProposal(opportunityId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => rejectProposal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals", opportunityId] });
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
    },
  });
}

export function useRequestProposalRevision(opportunityId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => requestProposalRevision(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["opportunity-proposals", opportunityId] });
      queryClient.invalidateQueries({ queryKey: ["proposals-me"] });
    },
  });
}

/**
 * There's no single aggregate endpoint for employer dashboard stats, so
 * this fetches every one of the employer's opportunities, then fetches
 * proposals for each in parallel to compute totals. Fine at MVP scale
 * (an employer with a handful of opportunities), would need a real
 * aggregate endpoint if opportunity counts grow large.
 */
export function useEmployerDashboardStats() {
  const { data: opportunities, isLoading: opportunitiesLoading } = useMyOpportunities();

  const openIds = useMemo(
    () => (opportunities ?? []).filter((o) => o.status === "open").map((o) => o.id),
    [opportunities]
  );

  const proposalQueries = useQuery({
    queryKey: ["all-proposals-for-my-opportunities", opportunities?.map((o) => o.id)],
    queryFn: async () => {
      if (!opportunities || opportunities.length === 0) return [];
      const results = await Promise.all(
        opportunities.map((o) => listProposalsForOpportunity(o.id))
      );
      return results.flat();
    },
    enabled: !!opportunities,
  });

  const openPositions = openIds.length;
  const hired = (opportunities ?? []).filter((o) => o.status === "filled").length;
  const totalApplications = proposalQueries.data?.length ?? 0;

  return {
    openPositions,
    hired,
    totalApplications,
    isLoading: opportunitiesLoading || proposalQueries.isLoading,
    opportunities: opportunities ?? [],
  };
}

export function useSubmitProposal(opportunityId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateProposalPayload) =>
      submitProposal(opportunityId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["opportunity", opportunityId],
      });
    },
  });
}

/** Email Verification - Request code */
export function useRequestEmailVerification() {
  return useMutation({
    mutationFn: () => requestEmailVerification(),
  });
}

/** Email Verification - Confirm code */
export function useConfirmEmailVerification() {
  return useMutation({
    mutationFn: (payload: VerifyCodePayload) => confirmEmailVerification(payload),
  });
}

/** Phone Verification - Request code */
export function useRequestPhoneVerification() {
  return useMutation({
    mutationFn: () => requestPhoneVerification(),
  });
}

/** Phone Verification - Confirm code */
export function useConfirmPhoneVerification() {
  return useMutation({
    mutationFn: (payload: VerifyCodePayload) => confirmPhoneVerification(payload),
  });
}