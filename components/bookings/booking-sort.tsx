"use client";

import { motion } from "framer-motion";
import { ArrowUpDown } from "lucide-react";
import type { SortOption } from "@/types/booking-dashboard";

interface BookingSortProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const SORT_OPTIONS: Array<{ id: SortOption; label: string }> = [
  { id: "date", label: "Date (Nearest First)" },
  { id: "status", label: "Status" },
  { id: "tutor", label: "Tutor Name" },
];

export function BookingSort({ sortBy, onSortChange }: BookingSortProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="flex items-center gap-2"
    >
      <ArrowUpDown className="h-4 w-4 text-text-secondary" />
      <select
        value={sortBy}
        onChange={e => onSortChange(e.target.value as SortOption)}
        className="px-3 py-1.5 rounded-lg border border-border bg-surface-bg text-sm text-text-primary focus:border-primary focus:outline-none transition-all"
      >
        {SORT_OPTIONS.map(option => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </motion.div>
  );
}
