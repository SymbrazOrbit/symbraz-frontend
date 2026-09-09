"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Menu, Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SearchBar } from "@/components/marketplace/search-bar";
import { FilterSidebarRail } from "@/components/marketplace/filter-sidebar-rail";
import { FilterDrawer } from "@/components/marketplace/filter-drawer";
import { SortDropdown } from "@/components/marketplace/sort-dropdown";
import { TutorCard } from "@/components/marketplace/tutor-card";
import { useTutorSearch } from "@/hooks/useTutorSearch";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";

function LearnerSearchContent() {
  const searchParams = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [params, setParams] = useState<MarketplaceSearchParams>({
    query: searchParams.get("q") || "",
    sortBy: "relevance",
    page: 1,
    limit: 12,
  });

  const { data, isLoading, isError } = useTutorSearch(params);
  const listings = data?.items ?? [];

  const activeFilterCount = [
    params.category,
    params.deliveryMode,
    params.language,
    params.minPrice,
    params.maxPrice,
  ].filter(Boolean).length;

  const hasActiveFilters = !!(params.query || activeFilterCount > 0);

  return (
    <div className="space-y-6 p-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <SearchBar
              value={params.query}
              onChange={(query) => setParams({ ...params, query, page: 1 })}
              placeholder="Search tutors, subjects..."
            />
          </div>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-md border border-border bg-surface-card p-2 hover:bg-surface-bg lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <FilterSidebarRail
            params={params}
            onParamsChange={(newParams) =>
              setParams({ ...params, ...newParams })
            }
            activeFilterCount={activeFilterCount}
          />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-text-secondary">
            {isLoading
              ? "Searching..."
              : `Showing ${listings.length} of ${data?.total ?? 0} tutors`}
          </p>

          <SortDropdown
            value={params.sortBy}
            onChange={(sortBy) => setParams({ ...params, sortBy, page: 1 })}
          />
        </div>
      </motion.div>

      <FilterDrawer
        params={params}
        onParamsChange={(newParams) => setParams({ ...params, ...newParams })}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div>
        {isLoading ? (
          <div className="flex min-h-96 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : isError ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            role="alert"
            className="flex flex-col items-center gap-2 rounded-lg border border-error/30 bg-error/5 p-8 text-center"
          >
            <AlertCircle className="h-6 w-6 text-error" />
            <p className="text-lg font-semibold text-text-primary">
              Couldn&apos;t load tutors
            </p>
            <p className="text-text-secondary">
              Something went wrong reaching the server. Try refreshing the page.
            </p>
          </motion.div>
        ) : listings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-lg border border-border bg-surface-card p-8 text-center"
          >
            <p className="mb-2 text-lg font-semibold text-text-primary">
              No tutors found
            </p>
            <p className="text-text-secondary">
              {hasActiveFilters
                ? "Try adjusting your search or filters to find more tutors"
                : "No tutors are available yet. Check back soon."}
            </p>
          </motion.div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing, index) => (
              <TutorCard
                key={listing.id}
                listing={listing}
                role="learner"
                delay={index * 0.05}
              />
            ))}
          </div>
        )}

        {data && listings.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-8 text-center text-sm text-text-secondary"
          >
            <p>
              Page {data.page} of {data.pages}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function LearnerSearchPage() {
  return (
    <Suspense fallback={null}>
      <LearnerSearchContent />
    </Suspense>
  );
}
