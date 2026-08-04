import { z } from "zod";

// Mirrors the confirmed /auth/register password policy exactly:
// >= 12 chars, upper, lower, number, special character.
const passwordSchema = z
  .string()
  .min(12, "Must be at least 12 characters")
  .regex(/[A-Z]/, "Must include an uppercase letter")
  .regex(/[a-z]/, "Must include a lowercase letter")
  .regex(/\d/, "Must include a number")
  .regex(/[^A-Za-z0-9]/, "Must include a special character");

export const registerSchema = z.object({
  // Required per confirmed backend DTO
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  displayName: z.string().trim().min(1, "Display name is required"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().trim().min(7, "Enter a valid phone number"),
  password: passwordSchema,

  // Optional per confirmed backend DTO
  country: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
  timezone: z.string().optional(),
  preferredLanguage: z.string().optional(),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
