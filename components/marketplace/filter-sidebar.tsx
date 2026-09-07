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

// These match the actual filters the search endpoint supports
// (SearchServiceListingsQueryDto on the backend). Previously this sidebar
// also offered rating, experience level, availability and multi-select
// subjects/languages - none of those were ever sent to the API, they just
// filtered the mock array client-side and quietly did nothing once real
// data was wired in. Categories/languages here are a starting set; once
// there's a real "list distinct categories" endpoint these can be fetched
// instead of hardcoded.
const CATEGORIES = [
  "Mathematics",
  "Science",
  "English",
  "Programming",
  "Web Development",
  "Data Science",
  "Business",
  "Languages",
];

const DELIVERY_MODES: { value: "virtual" | "physical" | "hybrid"; label: string }[] = [
  { value: "virtual", label: "Virtual" },
  { value: "physical", label: "In person" },
  { value: "hybrid", label: "Hybrid" },
];

const LANGUAGES = ["English", "Spanish", "French", "Mandarin", "German"];

export function FilterSidebar({
  params,
  onParamsChange,
  isOpen = true,
  onClose,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    price: true,
    category: true,
    deliveryMode: false,
    language: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const updateParams = (newParams: Partial<MarketplaceSearchParams>) => {
    onParamsChange({ ...params, ...newParams, page: 1 });
  };

  const content = (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => toggleSection("price")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Price</h3>
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", expandedSections.price && "rotate-180")}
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
                  updateParams({ minPrice: parseInt(e.target.value, 10) || undefined })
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
                  updateParams({ maxPrice: parseInt(e.target.value, 10) || undefined })
                }
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      <div>
        <button
          onClick={() => toggleSection("category")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Category</h3>
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", expandedSections.category && "rotate-180")}
          />
        </button>
        {expandedSections.category && (
          <div className="space-y-2 pt-4">
            {CATEGORIES.map((category) => (
              <label key={category} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={params.category === category}
                  onChange={(e) =>
                    updateParams({ category: e.target.checked ? category : undefined })
                  }
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div>
        <button
          onClick={() => toggleSection("deliveryMode")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Delivery</h3>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expandedSections.deliveryMode && "rotate-180"
            )}
          />
        </button>
        {expandedSections.deliveryMode && (
          <div className="space-y-2 pt-4">
            {DELIVERY_MODES.map((mode) => (
              <label key={mode.value} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={params.deliveryMode === mode.value}
                  onChange={(e) =>
                    updateParams({ deliveryMode: e.target.checked ? mode.value : undefined })
                  }
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">{mode.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div>
        <button
          onClick={() => toggleSection("language")}
          className="flex w-full items-center justify-between py-2"
        >
          <h3 className="font-semibold text-text-primary">Language</h3>
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", expandedSections.language && "rotate-180")}
          />
        </button>
        {expandedSections.language && (
          <div className="space-y-2 pt-4">
            {LANGUAGES.map((lang) => (
              <label key={lang} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={params.language === lang}
                  onChange={(e) => updateParams({ language: e.target.checked ? lang : undefined })}
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm text-text-primary">{lang}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() =>
          updateParams({
            query: "",
            category: undefined,
            deliveryMode: undefined,
            language: undefined,
            minPrice: undefined,
            maxPrice: undefined,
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
      {!isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 sm:hidden" onClick={onClose} />
      )}

      <motion.aside
        className={cn(
          "fixed left-0 top-16 z-50 h-[calc(100vh-64px)] w-64 border-r border-border bg-surface-card p-6 overflow-y-auto transition-transform sm:relative sm:top-0 sm:z-0 sm:translate-x-0",
          !isOpen && "-translate-x-full"
        )}
      >
        <div className="mb-4 flex items-center justify-between sm:hidden">
          <h2 className="font-semibold text-text-primary">Filters</h2>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>
        {content}
      </motion.aside>
    </>
  );
}