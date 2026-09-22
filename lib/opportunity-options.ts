import type { OpportunityType, RemoteType, IpOwnershipOption, Currency } from "@/types/opportunity";

export const OPPORTUNITY_TYPES: { value: OpportunityType; label: string }[] = [
  { value: "full_time", label: "Full-time" },
  { value: "part_time", label: "Part-time" },
  { value: "contract", label: "Contract" },
  { value: "freelance", label: "Freelance" },
  { value: "consulting", label: "Consulting" },
  { value: "research", label: "Research" },
  { value: "masterclass", label: "Masterclass" },
  { value: "corporate_training", label: "Corporate Training" },
  { value: "hackathon", label: "Hackathon" },
  { value: "bootcamp", label: "Bootcamp" },
  { value: "speaking", label: "Speaking Engagement" },
  { value: "technical_advisory", label: "Technical Advisory" },
  { value: "mentorship", label: "Mentorship" },
  { value: "grant", label: "Grant" },
  { value: "innovation_challenge", label: "Innovation Challenge" },
  { value: "volunteer", label: "Volunteer" },
  { value: "board_appointment", label: "Board Appointment" },
];

export const REMOTE_TYPES: { value: RemoteType; label: string }[] = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "Onsite" },
];

export const IP_OWNERSHIP_OPTIONS: { value: IpOwnershipOption; label: string }[] = [
  { value: "employer_owns_all", label: "Employer owns all IP" },
  { value: "expert_retains", label: "Expert retains IP" },
  { value: "shared", label: "Shared ownership" },
  { value: "custom", label: "Custom agreement" },
];

export const OPPORTUNITY_CURRENCIES: Currency[] = [
  "USD", "EUR", "GBP", "NGN", "CAD", "AUD", "AED",
  "INR", "ZAR", "GHS", "KES", "CHF", "JPY", "CNY",
];
