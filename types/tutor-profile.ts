// Mirrors TutorProfile / UpdateTutorProfileDto top-level fields, confirmed
// from GET /docs-json. Nested teachingExperience/consultingExperience/
// availability builders are intentionally out of scope for this pass -
// this covers headline, experience, expertise, and pricing only.

export interface TutorPricing {
  currency: string;
  hourlyRate?: string;
  fixedPackageRate?: string;
  groupRate?: string;
  consultingRate?: string;
}

export interface TutorProfileFull {
  id: string;
  userId: string;
  headline: string;
  yearsExperience: number;
  expertiseAreas: string[];
  industriesServed: string[];
  pricing: TutorPricing;
  kycStatus: "pending" | "verified" | "rejected";
}

export interface UpdateTutorProfilePayload {
  headline?: string;
  yearsExperience?: number;
  expertiseAreas?: string[];
  industriesServed?: string[];
  pricing?: TutorPricing;
}
