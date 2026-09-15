// Mirrors the backend TutorKyc / TutorProfile schemas (tag: "Tutor Profile"),
// confirmed from GET /docs-json. No mock data.

export type KycDocumentType =
  | "government_id"
  | "selfie_liveness"
  | "proof_of_address"
  | "tax_info";

export type KycReviewStatus = "pending" | "verified" | "rejected";

export interface TutorKycDocument {
  id: string;
  tutorProfileId: string;
  documentType: KycDocumentType;
  documentUrl: string;
  status: KycReviewStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  rejectionReason: string | null;
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmitKycDocumentPayload {
  documentType: KycDocumentType;
  documentUrl: string;
}

/**
 * Every document type required before a tutor becomes fully KYC verified.
 * Matches the backend note: "mandatory before receiving payment, offering
 * services, or appearing in search."
 */
export const REQUIRED_KYC_DOCUMENT_TYPES: {
  value: KycDocumentType;
  label: string;
  description: string;
}[] = [
  {
    value: "government_id",
    label: "Government ID",
    description: "A valid passport, driver's license, or national ID card.",
  },
  {
    value: "selfie_liveness",
    label: "Selfie / Liveness check",
    description: "A clear photo of yourself for identity verification.",
  },
  {
    value: "proof_of_address",
    label: "Proof of address",
    description: "A recent utility bill or bank statement showing your address.",
  },
  {
    value: "tax_info",
    label: "Tax information",
    description: "Tax identification document for your country.",
  },
];

export interface TutorProfileSummary {
  id: string;
  userId: string;
  headline: string;
  yearsExperience: number;
  kycStatus: KycReviewStatus;
}
