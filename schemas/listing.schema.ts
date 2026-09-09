import { z } from "zod";

const cancellationPolicySchema = z.object({
  freeCancellationHours: z.coerce.number().min(0),
  lateCancelFeePercent: z.coerce.number().min(0),
  noShowPenaltyPercent: z.coerce.number().min(0),
});

export const listingSchema = z
  .object({
    // Step 1 - Basics
    title: z.string().min(5, "Title must be at least 5 characters").max(150),
    shortDescription: z
      .string()
      .min(20, "Short description must be at least 20 characters")
      .max(300),
    detailedDescription: z
      .string()
      .min(50, "Detailed description must be at least 50 characters"),
    category: z.string().min(1, "Select a category"),
    subcategory: z.string().optional(),
    tags: z.array(z.string()).optional(),
    difficulty: z
  .preprocess(
    (val) => (val === "" ? undefined : val),
    z
      .enum(["beginner", "intermediate", "advanced", "all_levels"])
      .optional()
  ),
    prerequisites: z.string().optional(),

    // Step 2 - Format & Pricing
    engagementType: z.enum([
      "one_on_one_tutoring",
      "group_class",
      "corporate_training",
      "workshop",
      "masterclass",
      "bootcamp",
      "mentorship_program",
      "recorded_course",
      "speaking_engagement",
    ]),
    deliveryMode: z.enum(["virtual", "physical", "hybrid"]),
    pricingModel: z.enum([
      "hourly",
      "daily",
      "weekly",
      "monthly",
      "fixed",
      "negotiable",
      "free",
    ]),
    price: z
      .string()
      .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
        message: "Enter a valid price",
      }),
    currency: z.enum([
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
    ]),

    // Step 3 - Scheduling & Capacity
    timezone: z.string().min(1, "Select a timezone"),
    minStudents: z.coerce.number().min(1, "Minimum 1 student"),
    maxStudents: z.coerce.number().min(1, "Minimum 1 student"),
    languages: z.array(z.string()).optional(),

    // Step 4 - Resources & Policy (optional)
    includedResources: z
      .array(
        z.enum([
          "assignments",
          "notes",
          "recordings",
          "templates",
          "certificates",
          "projects",
          "datasets",
          "exercises",
        ])
      )
      .optional(),
    cancellationPolicy: cancellationPolicySchema.optional(),
  })
  .refine((data) => data.maxStudents >= data.minStudents, {
    message: "Max students must be greater than or equal to min students",
    path: ["maxStudents"],
  });

export type ListingFormValues = z.infer<typeof listingSchema>;

export const STEP_FIELDS: Record<number, (keyof ListingFormValues)[]> = {
  1: [
    "title",
    "shortDescription",
    "detailedDescription",
    "category",
    "subcategory",
    "tags",
    "difficulty",
    "prerequisites",
  ],
  2: ["engagementType", "deliveryMode", "pricingModel", "price", "currency"],
  3: ["timezone", "minStudents", "maxStudents", "languages"],
  4: ["includedResources", "cancellationPolicy"],
};
