export type DeliveryMode = "virtual" | "physical" | "hybrid";

export interface TutorSummary {
  id: string;
  userId: string;
  displayName: string;
  photoUrl: string | null;
  headline: string | null;
  yearsExperience: number;
  country: string | null;
}

export interface ServiceListingSearchItem {
  id: string;
  title: string;
  shortDescription: string;
  category: string;
  subcategory: string | null;
  tags: string[];
  price: string;
  currency: string;
  pricingModel: string;
  deliveryMode: DeliveryMode;
  engagementType: string;
  languages: string[];
  tutor: TutorSummary;
}

export interface ServiceListingSearchResponse {
  items: ServiceListingSearchItem[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface TutorProfilePublicUser {
  id: string;
  displayName: string;
  photoUrl: string | null;
  bio: string | null;
  country: string | null;
  timezone: string | null;
  headline: string | null;
}

export interface TutorEducation {
  id: string;
  degree: string;
  institution: string;
  graduationDate: string | null;
}

export interface TutorCertification {
  id: string;
  name: string;
  issuer: string;
  credentialId: string | null;
  expiryDate: string | null;
}

export interface TutorWorkExperience {
  id: string;
  employer: string;
  role: string;
  startDate: string;
  endDate: string | null;
  responsibilities: string | null;
}

export interface TutorPortfolioItem {
  id: string;
  title: string;
  description: string | null;
  type: string;
  url: string;
  verified: boolean;
  createdAt: string;
}

// Mirrors the backend's TutorProfilePublicResponseDto: the tutor's own
// professional fields spread flat, plus a display-safe `user` summary.
// This does NOT include a rating/review aggregate - there is no reviews
// system on the backend yet, so the UI should not show star ratings here.
export interface TutorPublicProfile {
  id: string;
  userId: string;
  user: TutorProfilePublicUser;
  headline: string | null;
  yearsExperience: number;
  expertiseAreas: string[];
  industriesServed: string[];
  education: TutorEducation[];
  certifications: TutorCertification[];
  workExperience: TutorWorkExperience[];
  portfolioItems: TutorPortfolioItem[];
  kycStatus: string;
}

export interface AvailabilitySlot {
  startAt: string;
  endAt: string;
  available: boolean;
}

export interface AvailabilityResponse {
  date: string;
  timezone: string;
  slots: AvailabilitySlot[];
}