import { z } from "zod";

export const marketplaceSearchSchema = z.object({
  query: z.string().optional().default(""),
  sortBy: z.enum(["relevance", "rating", "price-low", "price-high", "newest"]).optional().default("relevance"),
  minRating: z.number().min(0).max(5).optional(),
  maxPrice: z.number().positive().optional(),
  minPrice: z.number().positive().optional(),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  availability: z.enum(["flexible", "weekdays", "weekends"]).optional(),
  languages: z.array(z.string()).optional(),
  certifications: z.array(z.string()).optional(),
  country: z.string().optional(),
  subjects: z.array(z.string()).optional(),
  page: z.number().min(1).optional().default(1),
  limit: z.number().min(1).max(100).optional().default(12),
});

export type MarketplaceSearchParams = z.infer<typeof marketplaceSearchSchema>;
