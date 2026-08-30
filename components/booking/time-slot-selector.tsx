"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import type { BookingSlot } from "@/types/booking";
import { formatTime12Hour } from "@/lib/mock-data/booking";

interface TimeSlotselectorProps {
  slots: BookingSlot[] | null;
  isLoading: boolean;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

export function TimeSlotSelector({
  slots,
  isLoading,
  selectedTime,
  onSelectTime,
}: TimeSlotselectorProps) {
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
            <div
              key={i}
              className="h-10 rounded-md bg-surface-bg animate-pulse"
            />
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
          No time slots available for this date. Please select a different date.
        </p>
      </motion.div>
    );
  }

  const availableSlots = slots.filter(slot => slot.available);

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
            const isAvailable = slot.available;
            const isSelected = selectedTime === slot.time;

            return (
              <motion.button
                key={slot.time}
                onClick={() => isAvailable && onSelectTime(slot.time)}
                disabled={!isAvailable}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.02 }}
                whileHover={isAvailable ? { scale: 1.05 } : {}}
                whileTap={isAvailable ? { scale: 0.95 } : {}}
                className={`
                  py-2 px-3 rounded-md text-sm font-medium transition-all
                  ${isSelected
                    ? "bg-primary text-white"
                    : isAvailable
                      ? "bg-surface-bg text-text-primary hover:bg-primary/10 cursor-pointer"
                      : "bg-surface-bg text-text-secondary/40 cursor-not-allowed"
                  }
                `}
              >
                {formatTime12Hour(slot.time)}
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

      <div className="mt-4 p-3 bg-surface-bg rounded-md">
        <p className="text-xs text-text-secondary">
          <span className="font-medium text-text-primary">Timezone:</span> America/New_York (EDT)
        </p>
      </div>
    </motion.div>
  );
}
