import type {
  PricingModel,
  Currency,
  DeliveryMode,
  EngagementType,
  Difficulty,
  IncludedResource,
} from "@/types/service-listing";

export const CATEGORIES = [
  "Mathematics",
  "Sciences",
  "Languages",
  "Computer Science",
  "Business & Finance",
  "Test Prep",
  "Music & Arts",
  "Health & Wellness",
  "Career & Professional Development",
  "Other",
];

export const PRICING_MODELS: { value: PricingModel; label: string }[] = [
  { value: "hourly", label: "Hourly rate" },
  { value: "daily", label: "Daily rate" },
  { value: "weekly", label: "Weekly rate" },
  { value: "monthly", label: "Monthly rate" },
  { value: "fixed", label: "Fixed price" },
  { value: "negotiable", label: "Negotiable" },
  { value: "free", label: "Free" },
];

export const CURRENCIES: Currency[] = [
  "USD",
  "EUR",
  "GBP",
  "NGN",
  "CAD",
  "AUD",
  "AED",
  "INR",
  "ZAR",
  "GHS",
  "KES",
  "CHF",
  "JPY",
  "CNY",
];

export const DELIVERY_MODES: { value: DeliveryMode; label: string }[] = [
  { value: "virtual", label: "Virtual" },
  { value: "physical", label: "Physical" },
  { value: "hybrid", label: "Hybrid" },
];

export const ENGAGEMENT_TYPES: { value: EngagementType; label: string }[] = [
  { value: "one_on_one_tutoring", label: "1:1 Tutoring" },
  { value: "group_class", label: "Group Class" },
  { value: "corporate_training", label: "Corporate Training" },
  { value: "workshop", label: "Workshop" },
  { value: "masterclass", label: "Masterclass" },
  { value: "bootcamp", label: "Bootcamp" },
  { value: "mentorship_program", label: "Mentorship Program" },
  { value: "recorded_course", label: "Recorded Course" },
  { value: "speaking_engagement", label: "Speaking Engagement" },
];

export const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "all_levels", label: "All levels" },
];

export const INCLUDED_RESOURCES: { value: IncludedResource; label: string }[] = [
  { value: "assignments", label: "Assignments" },
  { value: "notes", label: "Notes" },
  { value: "recordings", label: "Recordings" },
  { value: "templates", label: "Templates" },
  { value: "certificates", label: "Certificates" },
  { value: "projects", label: "Projects" },
  { value: "datasets", label: "Datasets" },
  { value: "exercises", label: "Exercises" },
];

export const LANGUAGES = [
  "English",
  "French",
  "Arabic",
  "Spanish",
  "Portuguese",
  "Hausa",
  "Swahili",
];

export const TIMEZONES = [
  "Africa/Lagos",
  "Europe/London",
  "America/New_York",
  "Africa/Nairobi",
  "Asia/Kolkata",
];
