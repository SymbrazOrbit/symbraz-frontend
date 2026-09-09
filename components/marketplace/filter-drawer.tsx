"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { FilterFields } from "./filter-fields";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";
import { cn } from "@/lib/utils";

interface FilterDrawerProps {
  params: MarketplaceSearchParams;
  onParamsChange: (params: MarketplaceSearchParams) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function FilterDrawer({ params, onParamsChange, isOpen, onClose }: FilterDrawerProps) {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />
      )}

      <motion.aside
        className={cn(
          "fixed left-0 top-16 z-50 h-[calc(100vh-64px)] w-64 border-r border-border bg-surface-card p-6 overflow-y-auto transition-transform lg:hidden",
          !isOpen && "-translate-x-full"
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-text-primary">Filters</h2>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>
        <FilterFields params={params} onParamsChange={onParamsChange} />
      </motion.aside>
    </>
  );
}