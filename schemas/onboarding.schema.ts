import { z } from "zod";

export const onboardingSchema = z.object({
  roles: z
    .array(z.enum(["learner", "tutor", "employer"]))
    .min(1, "Select at least one role to continue"),
});

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;
