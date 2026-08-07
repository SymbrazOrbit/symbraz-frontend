"use client";

import { motion } from "framer-motion";
import { X, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  params: MarketplaceSearchParams;
  onParamsChange: (params: MarketplaceSearchParams) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const SUBJECTS = [
  "Mathematics",
  "Science",
  "English",
  "Programming",
  "Web Development",
  "Data Science",
  "Business",
  "Languages",
];

const LANGUAGES = ["English", "Spanish", "French", "Mandarin", "German"];

const EXPERIENCE_LEVELS = [
  { value: "beginner", label: "Beginner-friendly" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const AVAILABILITY = [
  { value: "flexible", label: "Flexible schedule" },
  { value: "weekdays", label: "Weekdays only" },
  { value: "weekends", label: "Weekends only" },
];

export function FilterSidebar({
  params,
  onParamsChange,
  isOpen = true,
  onClose,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    rating: true,
    price: true,
    experience: false,
    availability: false,
    subjects: false,
    languages: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const updateParams = (newParams: Partial<MarketplaceSearchParams>) => {
    onParamsChange({
      ...params,
      ...newParams,
      page: 1, // Reset to first page when filters change
    });
  };

  const content = (
    <div className="space-y-6">
      {/* Rating Filter */}
      <div>
        <button
          onClick={() => toggleSection("rating")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Rating</h3>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expandedSections.rating && "rotate-180"
            )}
          />
        </button>
        {expandedSections.rating && (
          <div className="space-y-2 pt-4">
            {[5, 4, 3].map((rating) => (
              <label
                key={rating}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={params.minRating === rating}
                  onChange={(e) =>
                    updateParams({
                      minRating: e.target.checked ? rating : undefined,
                    })
                  }
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">
                  {rating}+ stars
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div>
        <button
          onClick={() => toggleSection("price")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Price</h3>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expandedSections.price && "rotate-180"
            )}
          />
        </button>
        {expandedSections.price && (
          <div className="space-y-4 pt-4">
            <div>
              <label className="text-xs font-medium text-text-secondary">
                Min Price: ${params.minPrice || 0}
              </label>
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={params.minPrice || 0}
                onChange={(e) =>
                  updateParams({ minPrice: parseInt(e.target.value) })
                }
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">
                Max Price: ${params.maxPrice || 500}
              </label>
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={params.maxPrice || 500}
                onChange={(e) =>
                  updateParams({ maxPrice: parseInt(e.target.value) })
                }
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Experience Level Filter */}
      <div>
        <button
          onClick={() => toggleSection("experience")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Experience</h3>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expandedSections.experience && "rotate-180"
            )}
          />
        </button>
        {expandedSections.experience && (
          <div className="space-y-2 pt-4">
            {EXPERIENCE_LEVELS.map((level) => (
              <label
                key={level.value}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={params.experienceLevel === level.value}
                  onChange={(e) =>
                    updateParams({
                      experienceLevel: e.target.checked
                        ? (level.value as any)
                        : undefined,
                    })
                  }
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">{level.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Availability Filter */}
      <div>
        <button
          onClick={() => toggleSection("availability")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Availability</h3>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expandedSections.availability && "rotate-180"
            )}
          />
        </button>
        {expandedSections.availability && (
          <div className="space-y-2 pt-4">
            {AVAILABILITY.map((opt) => (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={params.availability === opt.value}
                  onChange={(e) =>
                    updateParams({
                      availability: e.target.checked ? (opt.value as any) : undefined,
                    })
                  }
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">{opt.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Subjects Filter */}
      <div>
        <button
          onClick={() => toggleSection("subjects")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Subjects</h3>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expandedSections.subjects && "rotate-180"
            )}
          />
        </button>
        {expandedSections.subjects && (
          <div className="space-y-2 pt-4">
            {SUBJECTS.map((subject) => (
              <label
                key={subject}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={params.subjects?.includes(subject) || false}
                  onChange={(e) => {
                    const current = params.subjects || [];
                    const updated = e.target.checked
                      ? [...current, subject]
                      : current.filter((s) => s !== subject);
                    updateParams({
                      subjects: updated.length > 0 ? updated : undefined,
                    });
                  }}
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">{subject}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Languages Filter */}
      <div>
        <button
          onClick={() => toggleSection("languages")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Languages</h3>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expandedSections.languages && "rotate-180"
            )}
          />
        </button>
        {expandedSections.languages && (
          <div className="space-y-2 pt-4">
            {LANGUAGES.map((lang) => (
              <label
                key={lang}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={params.languages?.includes(lang) || false}
                  onChange={(e) => {
                    const current = params.languages || [];
                    const updated = e.target.checked
                      ? [...current, lang]
                      : current.filter((l) => l !== lang);
                    updateParams({
                      languages: updated.length > 0 ? updated : undefined,
                    });
                  }}
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">{lang}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Clear Filters */}
      <button
        onClick={() =>
          updateParams({
            query: "",
            minRating: undefined,
            minPrice: undefined,
            maxPrice: undefined,
            experienceLevel: undefined,
            availability: undefined,
            subjects: undefined,
            languages: undefined,
            sortBy: "relevance",
          })
        }
        className="w-full rounded-md border border-border py-2 text-sm font-medium text-text-primary hover:bg-surface-bg transition-colors"
      >
        Clear Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {!isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 sm:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        className={cn(
          "fixed left-0 top-16 z-50 h-[calc(100vh-64px)] w-64 border-r border-border bg-surface-card p-6 overflow-y-auto transition-transform sm:relative sm:top-0 sm:z-0 sm:translate-x-0",
          !isOpen && "-translate-x-full"
        )}
      >
        <div className="mb-4 flex items-center justify-between sm:hidden">
          <h2 className="font-semibold text-text-primary">Filters</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {content}
      </motion.aside>
    </>
  );
}
