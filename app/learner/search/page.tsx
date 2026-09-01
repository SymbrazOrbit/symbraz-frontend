"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Menu, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { SearchBar } from "@/components/marketplace/search-bar";
import { FilterSidebar } from "@/components/marketplace/filter-sidebar";
import { SortDropdown } from "@/components/marketplace/sort-dropdown";
import { TutorCard } from "@/components/marketplace/tutor-card";
import { getMockSearchTutorsResponse } from "@/lib/mock-data/tutors";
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

  // TODO: Replace mock data with real API call using useTutorSearch hook
  // const { data, isLoading, error } = useTutorSearch(params);
  const isLoading = false;
  const mockResponse = getMockSearchTutorsResponse(params.page, params.limit);
  const data = {
    tutors: mockResponse.data.tutors,
    total: mockResponse.data.meta.total,
    page: mockResponse.data.meta.page,
    limit: mockResponse.data.meta.limit,
    hasMore: mockResponse.data.meta.page < mockResponse.data.meta.pages,
  };

  const filteredTutors = data.tutors.filter((tutor) => {
    if (params.query) {
      const query = params.query.toLowerCase();
      const matchesQuery =
        tutor.displayName.toLowerCase().includes(query) ||
        tutor.headline.toLowerCase().includes(query) ||
        tutor.subjects.some((s) => s.toLowerCase().includes(query));

      if (!matchesQuery) return false;
    }

    if (params.minRating && tutor.rating < params.minRating) return false;
    if (params.minPrice && tutor.hourlyRate < params.minPrice) return false;
    if (params.maxPrice && tutor.hourlyRate > params.maxPrice) return false;

    if (
      params.experienceLevel &&
      params.experienceLevel === "beginner" &&
      tutor.experienceYears > 3
    ) {
      return false;
    }

    if (
      params.experienceLevel &&
      params.experienceLevel === "intermediate" &&
      (tutor.experienceYears < 3 || tutor.experienceYears > 7)
    ) {
      return false;
    }

    if (
      params.experienceLevel &&
      params.experienceLevel === "advanced" &&
      tutor.experienceYears < 7
    ) {
      return false;
    }

    if (
      params.availability &&
      tutor.availability !== params.availability
    ) {
      return false;
    }

    if (params.languages && params.languages.length > 0) {
      const hasLanguage = params.languages.some((lang) =>
        tutor.languages.includes(lang)
      );

      if (!hasLanguage) return false;
    }

    if (params.subjects && params.subjects.length > 0) {
      const hasSubject = params.subjects.some((subject) =>
        tutor.subjects.includes(subject)
      );

      if (!hasSubject) return false;
    }

    return true;
  });

  const sortedTutors = [...filteredTutors].sort((a, b) => {
    switch (params.sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "price-low":
        return a.hourlyRate - b.hourlyRate;
      case "price-high":
        return b.hourlyRate - a.hourlyRate;
      case "newest":
        return b.reviewCount - a.reviewCount;
      case "relevance":
      default:
        return 0;
    }
  });

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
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
              onChange={(query) =>
                setParams({ ...params, query, page: 1 })
              }
              placeholder="Search tutors, subjects..."
            />
          </div>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-md border border-border bg-surface-card p-2 hover:bg-surface-bg lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-text-secondary">
            Showing {sortedTutors.length} of {data.total} tutors
          </p>

          <SortDropdown
            value={params.sortBy}
            onChange={(sortBy) =>
              setParams({ ...params, sortBy: sortBy as any })
            }
          />
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className={`space-y-4 lg:block ${
            sidebarOpen ? "block" : "hidden"
          }`}
        >
          <FilterSidebar
            params={params}
            onParamsChange={(newParams) =>
              setParams({ ...params, ...newParams })
            }
          />
        </motion.div>

        {/* Results */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="flex min-h-96 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : sortedTutors.length === 0 ? (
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
                Try adjusting your search or filters to find more tutors
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedTutors.map((tutor, index) => (
                <TutorCard
                  key={tutor.id}
                  tutor={tutor}
                  role="learner"
                  delay={index * 0.05}
                />
              ))}
            </div>
          )}

          {/* Pagination Info */}
          {sortedTutors.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="mt-8 text-center text-sm text-text-secondary"
            >
              <p>
                Page {params.page} of {Math.ceil(data.total / data.limit)}
              </p>
            </motion.div>
          )}
        </div>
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

