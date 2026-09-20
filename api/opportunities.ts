import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type {
  CreateOpportunityPayload,
  UpdateOpportunityPayload,
  Opportunity,
  Proposal,
} from "@/types/opportunity";

/**
 * Confirmed live in the backend (tag: "Talent Marketplace"). No mock data.
 */

export async function createOpportunity(
  payload: CreateOpportunityPayload
): Promise<Opportunity> {
  const { data } = await axiosInstance.post("/opportunities", payload);
  return unwrapResponse<Opportunity>(data);
}

export async function updateOpportunity(
  id: string,
  payload: UpdateOpportunityPayload
): Promise<Opportunity> {
  const { data } = await axiosInstance.patch(`/opportunities/${id}`, payload);
  return unwrapResponse<Opportunity>(data);
}

export async function getOpportunity(id: string): Promise<Opportunity> {
  const { data } = await axiosInstance.get(`/opportunities/${id}`);
  return unwrapResponse<Opportunity>(data);
}

export async function publishOpportunity(id: string): Promise<Opportunity> {
  const { data } = await axiosInstance.patch(`/opportunities/${id}/publish`);
  return unwrapResponse<Opportunity>(data);
}

export async function closeOpportunity(id: string): Promise<Opportunity> {
  const { data } = await axiosInstance.patch(`/opportunities/${id}/close`);
  return unwrapResponse<Opportunity>(data);
}

/** List the caller's own opportunities, any status. */
export async function listMyOpportunities(): Promise<Opportunity[]> {
  const { data } = await axiosInstance.get("/opportunities/me");
  return unwrapResponse<Opportunity[]>(data);
}

export interface OpportunitySearchParams {
  skill?: string;
  industry?: string;
  type?: string;
  status?: string;
}

/** Search open opportunities (expert-facing). */
export async function searchOpportunities(
  params: OpportunitySearchParams
): Promise<Opportunity[]> {
  const { data } = await axiosInstance.get("/opportunities", { params });
  return unwrapResponse<Opportunity[]>(data);
}

/** List proposals received for one of the caller's opportunities. */
export async function listProposalsForOpportunity(
  opportunityId: string
): Promise<Proposal[]> {
  const { data } = await axiosInstance.get(
    `/opportunities/${opportunityId}/proposals`
  );
  return unwrapResponse<Proposal[]>(data);
}

export async function shortlistProposal(id: string): Promise<Proposal> {
  const { data } = await axiosInstance.patch(`/proposals/${id}/shortlist`);
  return unwrapResponse<Proposal>(data);
}

export async function rejectProposal(id: string): Promise<Proposal> {
  const { data } = await axiosInstance.patch(`/proposals/${id}/reject`);
  return unwrapResponse<Proposal>(data);
}

export async function requestProposalRevision(id: string): Promise<Proposal> {
  const { data } = await axiosInstance.patch(`/proposals/${id}/request-revision`);
  return unwrapResponse<Proposal>(data);
}

/** Submit a proposal for an opportunity (tutor applying). */
export interface CreateProposalPayload {
  coverLetter: string;
  technicalApproach: string;
  timeline: string;
  budget: string;
  portfolioRefs?: string[];
}

export async function submitProposal(
  opportunityId: string,
  payload: CreateProposalPayload
): Promise<Proposal> {
  const { data } = await axiosInstance.post(
    `/opportunities/${opportunityId}/proposals`,
    payload
  );
  return unwrapResponse<Proposal>(data);
}

/** Email & Phone Verification Endpoints */
export interface VerificationCodeResponse {
  success: true;
  statusCode: 201;
  data: {
    code: string;
  };
  meta: {
    timestamp: string;
  };
}

export interface VerifyCodePayload {
  code: string;
}

// Email Verification
export async function requestEmailVerification(): Promise<VerificationCodeResponse> {
  const { data } = await axiosInstance.post("/auth/verify-email/request");
  return data;
}

export async function confirmEmailVerification(
  payload: VerifyCodePayload
): Promise<VerificationCodeResponse> {
  const { data } = await axiosInstance.post("/auth/verify-email/confirm", payload);
  return data;
}

// Phone Verification
export async function requestPhoneVerification(): Promise<VerificationCodeResponse> {
  const { data } = await axiosInstance.post("/auth/verify-phone/request");
  return data;
}

export async function confirmPhoneVerification(
  payload: VerifyCodePayload
): Promise<VerificationCodeResponse> {
  const { data } = await axiosInstance.post("/auth/verify-phone/confirm", payload);
  return data;
}
