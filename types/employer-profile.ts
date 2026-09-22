// Employer Profile Types - Mirrors TutorProfile / UpdateTutorProfileDto pattern
// Confirmed from GET /docs-json endpoints and FRD section 9 (Talent Marketplace)

export interface EmployerProfileFull {
  id: string;
  userId: string;
  companyName: string;
  industry: string;
  companySize: string;
  website: string;
  description: string;
  location: string;
  hiringInterests: string[];
  verificationStatus: "pending" | "verified" | "rejected";
}

export interface UpdateEmployerProfilePayload {
  companyName?: string;
  industry?: string;
  companySize?: string;
  website?: string;
  description?: string;
  location?: string;
  hiringInterests?: string[];
}
