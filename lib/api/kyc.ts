import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { TutorKycDocument, SubmitKycDocumentPayload } from "@/types/kyc";

/**
 * Confirmed live in the backend (tag: "Tutor Profile"). One row per
 * submission, resubmitting after a rejection creates a new row rather
 * than overwriting - the backend keeps the rejected one for history.
 */
export async function submitKycDocument(
  payload: SubmitKycDocumentPayload
): Promise<TutorKycDocument> {
  const { data } = await axiosInstance.post(
    "/tutor-profiles/me/kyc-documents",
    payload
  );
  return unwrapResponse<TutorKycDocument>(data);
}

/**
 * Returns every submission with its review status, so the tutor can see
 * which documents still need attention and resubmit rejected ones.
 */
export async function listMyKycDocuments(): Promise<TutorKycDocument[]> {
  const { data } = await axiosInstance.get(
    "/tutor-profiles/me/kyc-documents"
  );
  return unwrapResponse<TutorKycDocument[]>(data);
}
