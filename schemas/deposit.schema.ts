import { z } from "zod";
import { CURRENCIES } from "@/lib/listing-options";

// amount stays a string end to end: validated by pattern, never parsed to a
// float. The API expects a decimal string in major units (naira, not kobo).
export const depositSchema = z.object({
  currency: z
    .string()
    .refine((value) => (CURRENCIES as string[]).includes(value), {
      message: "Choose a currency",
    }),
  amount: z
    .string()
    .trim()
    .min(1, "Enter an amount")
    .regex(
      /^\d{1,12}(\.\d{1,2})?$/,
      "Enter a valid amount with up to 2 decimal places"
    )
    .refine((value) => /[1-9]/.test(value), {
      message: "Amount must be greater than zero",
    }),
});

export type DepositFormValues = z.infer<typeof depositSchema>;
