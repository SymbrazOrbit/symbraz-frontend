"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { BookingTab } from "@/types/booking-dashboard";

interface BookingFiltersProps {
  tab: BookingTab;
  onTabChange: (tab: BookingTab) => void;
  tutorId?: string;
  onTutorChange: (tutorId?: string) => void;
  tutorOptions: Array<{ id: string; name: string }>;
  bookingCount: number;
}

export function BookingFilters({
  tab,
  onTabChange,
  tutorId,
  onTutorChange,
  tutorOptions,
  bookingCount,
}: BookingFiltersProps) {
  const tabs: Array<{ id: BookingTab; label: string }> = [
    { id: "upcoming", label: "Upcoming" },
    { id: "completed", label: "Completed" },
    { id: "cancelled", label: "Cancelled" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {tabs.map((t, index) => (
          <motion.button
            key={t.id}
            onClick={() => {
              onTabChange(t.id);
              onTutorChange(undefined); // Reset tutor filter when changing tabs
            }}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`
              px-4 py-3 font-medium text-sm transition-all border-b-2 -mb-[2px]
              ${tab === t.id
                ? "text-primary border-primary"
                : "text-text-secondary border-transparent hover:text-text-primary"
              }
            `}
          >
            {t.label}
          </motion.button>
        ))}
      </div>

      {/* Tutor Filter */}
      {tutorOptions.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-2 flex-wrap"
        >
          <label className="text-sm font-medium text-text-secondary">Filter by tutor:</label>
          <select
            value={tutorId || ""}
            onChange={e => onTutorChange(e.target.value || undefined)}
            className="px-3 py-1.5 rounded-lg border border-border bg-surface-bg text-sm text-text-primary focus:border-primary focus:outline-none"
          >
            <option value="">All tutors ({bookingCount})</option>
            {tutorOptions.map(tutor => (
              <option key={tutor.id} value={tutor.id}>
                {tutor.name}
              </option>
            ))}
          </select>
          {tutorId && (
            <button
              onClick={() => onTutorChange(undefined)}
              className="text-xs text-text-secondary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
