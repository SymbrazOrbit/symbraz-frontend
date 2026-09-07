"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import type { AvailabilitySlot } from "@/types/tutor";
import { formatIsoTime12Hour } from "@/lib/booking-utils";

interface TimeSlotSelectorProps {
  slots: AvailabilitySlot[] | undefined;
  isLoading: boolean;
  selectedStartAt: string | null;
  onSelectSlot: (slot: AvailabilitySlot) => void;
}

export function TimeSlotSelector({
  slots,
  isLoading,
  selectedStartAt,
  onSelectSlot,
}: TimeSlotSelectorProps) {
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="rounded-lg border border-border bg-surface-card p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Select Time</h3>
        </div>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 rounded-md bg-surface-bg animate-pulse" />
          ))}
        </div>
      </motion.div>
    );
  }

  if (!slots || slots.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="rounded-lg border border-border bg-surface-card p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Select Time</h3>
        </div>
        <p className="text-sm text-text-secondary">
          This tutor has no working hours set for this date. Please select a different date.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Clock className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-text-primary">Select Time</h3>
      </div>

      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-2 md:grid-cols-4">
          {slots.map((slot, index) => {
            const isSelected = selectedStartAt === slot.startAt;

            return (
              <motion.button
                key={slot.startAt}
                onClick={() => slot.available && onSelectSlot(slot)}
                disabled={!slot.available}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.02 }}
                whileHover={slot.available ? { scale: 1.05 } : {}}
                whileTap={slot.available ? { scale: 0.95 } : {}}
                className={`
                  py-2 px-3 rounded-md text-sm font-medium transition-all
                  ${
                    isSelected
                      ? "bg-primary text-white"
                      : slot.available
                        ? "bg-surface-bg text-text-primary hover:bg-primary/10 cursor-pointer"
                        : "bg-surface-bg text-text-secondary/40 cursor-not-allowed"
                  }
                `}
              >
                {formatIsoTime12Hour(slot.startAt)}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-4 flex gap-4 text-xs text-text-secondary">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-primary" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-surface-bg" />
            <span>Booked</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}