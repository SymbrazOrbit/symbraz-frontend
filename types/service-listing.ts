// Types mirror the backend DTOs exactly (CreateServiceListingDto / ServiceListing
// / UpdateServiceListingDto), confirmed from GET /docs-json on 2026-09-02.
// Field names, enums, and required/optional status are 1:1 with the backend.

export type PricingModel =
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "fixed"
  | "negotiable"
  | "free";

export type Currency =
  | "USD"
  | "EUR"
  | "GBP"
  | "NGN"
  | "CAD"
  | "AUD"
  | "AED"
  | "INR"
  | "ZAR"
  | "GHS"
  | "KES"
  | "CHF"
  | "JPY"
  | "CNY";

export type DeliveryMode = "virtual" | "physical" | "hybrid";

export type EngagementType =
  | "one_on_one_tutoring"
  | "group_class"
  | "corporate_training"
  | "workshop"
  | "masterclass"
  | "bootcamp"
  | "mentorship_program"
  | "recorded_course"
  | "speaking_engagement";

export type Difficulty = "beginner" | "intermediate" | "advanced" | "all_levels";

export type IncludedResource =
  | "assignments"
  | "notes"
  | "recordings"
  | "templates"
  | "certificates"
  | "projects"
  | "datasets"
  | "exercises";

export type ListingStatus = "draft" | "published" | "archived";

export interface CancellationPolicy {
  freeCancellationHours: number;
  lateCancelFeePercent: number;
  noShowPenaltyPercent: number;
}

/** Matches CreateServiceListingDto required + optional fields exactly. */
export interface CreateServiceListingPayload {
  // Required
  title: string;
  shortDescription: string;
  detailedDescription: string;
  category: string;
  pricingModel: PricingModel;
  price: string; // decimal string, e.g. "25.00"
  currency: Currency;
  deliveryMode: DeliveryMode;
  engagementType: EngagementType;
  timezone: string;
  minStudents: number;
  maxStudents: number;

  // Optional
  subcategory?: string;
  tags?: string[];
  difficulty?: Difficulty;
  prerequisites?: string;
  languages?: string[];
  includedResources?: IncludedResource[];
  cancellationPolicy?: CancellationPolicy;
}

export type UpdateServiceListingPayload = Partial<CreateServiceListingPayload>;

export interface ServiceListing extends CreateServiceListingPayload {
  id: string;
  tutorProfileId: string;
  tutorUserId: string;
  status: ListingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ListingSearchParams {
  category?: string;
  deliveryMode?: DeliveryMode;
}
