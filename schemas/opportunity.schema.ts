import { z } from "zod";

const OPPORTUNITY_TYPE_VALUES = [
  "full_time", "part_time", "contract", "freelance", "consulting",
  "research", "masterclass", "corporate_training", "hackathon",
  "bootcamp", "speaking", "technical_advisory", "mentorship", "grant",
  "innovation_challenge", "volunteer", "board_appointment",
] as const;

const CURRENCY_VALUES = [
  "USD", "EUR", "GBP", "NGN", "CAD", "AUD", "AED",
  "INR", "ZAR", "GHS", "KES", "CHF", "JPY", "CNY",
] as const;

export const opportunitySchema = z.object({
  // Step 1 - Basics
  title: z.string().min(5, "Title must be at least 5 characters").max(150),
  type: z.enum(OPPORTUNITY_TYPE_VALUES),
  description: z
    .string()
    .min(50, "Description must be at least 50 characters"),
  objectives: z.string().optional(),
  industry: z.string().optional(),
  requiredSkills: z.array(z.string()).min(1, "Add at least one required skill"),

  // Step 2 - Budget & Timeline
  budgetMin: z.string().optional(),
  budgetMax: z.string().optional(),
  currency: z.enum(CURRENCY_VALUES),
  timeline: z.string().optional(),
  deadline: z.string().optional(),

  // Step 3 - Location & Requirements
  remoteType: z.enum(["remote", "hybrid", "onsite"]),
  location: z.string().optional(),
  experienceRequirement: z.string().optional(),
  educationRequirement: z.string().optional(),
  languageRequirements: z.array(z.string()).optional(),
  numberOfExpertsNeeded: z.coerce.number().min(1, "At least 1 expert needed"),

  // Step 4 - Terms
  ipOwnershipOption: z.enum([
    "employer_owns_all",
    "expert_retains",
    "shared",
    "custom",
  ]),
  evaluationCriteria: z.string().optional(),
});

export type OpportunityFormValues = z.infer<typeof opportunitySchema>;

export const OPPORTUNITY_STEP_FIELDS: Record<number, (keyof OpportunityFormValues)[]> = {
  1: ["title", "type", "description", "objectives", "industry", "requiredSkills"],
  2: ["budgetMin", "budgetMax", "currency", "timeline", "deadline"],
  3: [
    "remoteType",
    "location",
    "experienceRequirement",
    "educationRequirement",
    "languageRequirements",
    "numberOfExpertsNeeded",
  ],
  4: ["ipOwnershipOption", "evaluationCriteria"],
};
