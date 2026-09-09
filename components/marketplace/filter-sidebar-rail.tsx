"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { FilterFields } from "./filter-fields";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";

interface FilterSidebarRailProps {
  params: MarketplaceSearchParams;
  onParamsChange: (params: MarketplaceSearchParams) => void;
  activeFilterCount?: number;
}

export function FilterSidebarRail({
  params,
  onParamsChange,
  activeFilterCount = 0,
}: FilterSidebarRailProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="relative hidden lg:inline"
    >
      {/* Collapsed rail - always visible; click also toggles for keyboard/touch users */}
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label="Toggle filters"
        className="relative flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface-card hover:bg-surface-bg transition-colors"
      >
        <SlidersHorizontal className="h-4 w-4 text-text-secondary" />
        {activeFilterCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-white">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Expanded panel - overlays content, doesn't shift layout */}
      <motion.div
        initial={false}
        animate={{
          width: expanded ? 280 : 0,
          opacity: expanded ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="absolute left-0 top-0 z-20 overflow-hidden rounded-lg border border-border bg-surface-card shadow-lg"
      >
        <div className="w-[280px] p-6">
          <FilterFields params={params} onParamsChange={onParamsChange} />
        </div>
      </motion.div>
    </div>
  );
}