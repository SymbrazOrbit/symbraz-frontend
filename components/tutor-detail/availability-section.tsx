"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Loader2, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { TutorAvailability } from "@/types/tutor";
import { cn } from "@/lib/utils";

interface TutorAvailabilityProps {
  availability: TutorAvailability[] | undefined;
  isLoading?: boolean;
  tutorId: string;
  delay?: number;
}

export function TutorAvailability({
  availability = [],
  isLoading = false,
  tutorId,
  delay = 0.35,
}: TutorAvailabilityProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(
    availability?.[0]?.date || null
  );

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay }}
        className="rounded-lg border border-border bg-surface-card p-6"
      >
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </motion.div>
    );
  }

  const selectedAvailability = availability?.find(
    (a) => a.date === selectedDate
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6 rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-6 w-6 text-primary" />
        <h2 className="text-xl font-semibold text-text-primary">
          Book a session
        </h2>
      </div>

      {!availability || availability.length === 0 ? (
        <div className="text-center py-8">
          <Clock className="mx-auto h-8 w-8 text-text-secondary mb-2" />
          <p className="text-text-secondary mb-4">
            No availability shown for the next 7 days
          </p>
          <p className="text-xs text-text-secondary">
            Please check back later or contact the tutor directly
          </p>
        </div>
      ) : (
        <>
          {/* Date Selector */}
          <div>
            <p className="text-sm font-medium text-text-secondary mb-3">
              Select a date
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {availability.map((day) => {
                const date = new Date(day.date);
                const dayName = date.toLocaleDateString("en-US", {
                  weekday: "short",
                });
                const dayNum = date.getDate();

                return (
                  <button
                    key={day.date}
                    onClick={() => setSelectedDate(day.date)}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-all",
                      selectedDate === day.date
                        ? "bg-primary text-white ring-2 ring-primary/30"
                        : "bg-surface-bg text-text-primary hover:border-primary/30 border border-border"
                    )}
                  >
                    <div className="font-semibold">{dayName}</div>
                    <div className="text-xs opacity-75">{dayNum}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slots */}
          {selectedAvailability && (
            <div>
              <p className="text-sm font-medium text-text-secondary mb-3">
                Available times
              </p>
              <div className="grid gap-2 sm:grid-cols-4">
                {selectedAvailability.slots.map((slot) => (
                  <motion.button
                    key={slot.time}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    disabled={!slot.available}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed",
                      slot.available
                        ? "bg-success/10 text-success border border-success/30 hover:bg-success/20"
                        : "bg-surface-bg text-text-secondary"
                    )}
                  >
                    {slot.time}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="rounded-md bg-primary/5 border border-primary/20 p-4">
            <p className="text-sm text-text-secondary mb-3">
              Ready to book? Select a time above and proceed to checkout.
            </p>
            <Link
              href={`/learner/booking/${tutorId}`}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
            >
              Continue to Booking <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </>
      )}
    </motion.div>
  );
}
