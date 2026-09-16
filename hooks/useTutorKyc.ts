"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { submitKycDocument, listMyKycDocuments } from "@/lib/api/kyc";
import { getMyTutorProfile } from "@/lib/api/profiles";
import type { SubmitKycDocumentPayload } from "@/types/kyc";

const KYC_DOCUMENTS_KEY = ["my-kyc-documents"];
const TUTOR_PROFILE_KEY = ["my-tutor-profile"];

export function useMyKycDocuments() {
  return useQuery({
    queryKey: KYC_DOCUMENTS_KEY,
    queryFn: listMyKycDocuments,
  });
}

export function useSubmitKycDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SubmitKycDocumentPayload) =>
      submitKycDocument(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KYC_DOCUMENTS_KEY });
      queryClient.invalidateQueries({ queryKey: TUTOR_PROFILE_KEY });
    },
  });
}

/**
 * Overall kycStatus lives on the tutor profile itself, only becomes
 * "verified" once every required document type has an individually
 * verified submission.
 */
export function useMyTutorProfile() {
  return useQuery({
    queryKey: TUTOR_PROFILE_KEY,
    queryFn: getMyTutorProfile,
  });
}
