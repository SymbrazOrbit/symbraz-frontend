import { z } from "zod";

// Every field here is sent straight to GET /service-listings on the API.
// Keep this in sync with the backend's SearchServiceListingsQueryDto - do
// not add UI filters here that the backend can't actually apply, that is
// how the old mock-data version ended up with rating/experience filters
// that silently did nothing.
export const marketplaceSearchSchema = z.object({
  query: z.string().optional().default(""),
  category: z.string().optional(),
  deliveryMode: z.enum(["virtual", "physical", "hybrid"]).optional(),
  language: z.string().optional(),
  minPrice: z.number().positive().optional(),
  maxPrice: z.number().positive().optional(),
  sortBy: z
    .enum(["relevance", "price-low", "price-high", "newest"])
    .optional()
    .default("relevance"),
  page: z.number().min(1).optional().default(1),
  limit: z.number().min(1).max(100).optional().default(12),
});

export type MarketplaceSearchParams = z.infer<typeof marketplaceSearchSchema>;