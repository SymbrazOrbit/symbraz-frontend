"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { TutorData } from "@/lib/mock-data/tutors";
import { formatTime12Hour } from "@/lib/mock-data/booking";

interface BookingSummaryProps {
  tutor: TutorData;
  selectedDate: string | null;
  selectedTime: string | null;
  duration: number;
  totalCost: number;
  tutorId: string;
  isComplete: boolean;
}

export function BookingSummary({
  tutor,
  selectedDate,
  selectedTime,
  duration,
  totalCost,
  tutorId,
  isComplete,
}: BookingSummaryProps) {
  const formatDate = (dateString: string | null): string => {
    if (!dateString) return "Not selected";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  // Create a simple booking ID (would come from backend in real app)
  const bookingId = `${tutorId}-${selectedDate}-${selectedTime}`.replace(/:/g, "-");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-lg border border-border bg-surface-card p-6 space-y-6 md:sticky md:top-6"
    >
      <h2 className="text-lg font-semibold text-text-primary">Booking Summary</h2>

      {/* Tutor Info */}
      <div className="pb-4 border-b border-border">
        <p className="text-sm text-text-secondary mb-2">With</p>
        <p className="font-semibold text-text-primary">{tutor.displayName}</p>
        <p className="text-sm text-text-secondary">{tutor.headline}</p>
      </div>

      {/* Session Details */}
      <div className="space-y-3 pb-4 border-b border-border">
        <div>
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-1">
            Date
          </p>
          <p className="font-medium text-text-primary">
            {formatDate(selectedDate)}
            {isComplete && selectedDate && (
              <CheckCircle className="h-4 w-4 text-success inline ml-2" />
            )}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-1">
            Time
          </p>
          <p className="font-medium text-text-primary">
            {selectedTime ? formatTime12Hour(selectedTime) : "Not selected"}
            {isComplete && selectedTime && (
              <CheckCircle className="h-4 w-4 text-success inline ml-2" />
            )}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-1">
            Duration
          </p>
          <p className="font-medium text-text-primary">{duration} minutes</p>
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="space-y-2 pb-4 border-b border-border">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">
            ${tutor.hourlyRate}/hour × {duration} minutes
          </span>
          <span className="font-medium text-text-primary">${totalCost.toFixed(2)}</span>
        </div>
      </div>

      {/* Total */}
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
        className="rounded-lg bg-primary/10 border border-primary/20 p-4"
      >
        <p className="text-sm text-text-secondary mb-1">Total</p>
        <p className="text-3xl font-bold text-primary">
          ${totalCost.toFixed(2)}
        </p>
      </motion.div>

      {/* Actions */}
      <div className="space-y-2 pt-2">
        <Link
          href={isComplete ? `/learner/checkout/${bookingId}` : "#"}
          onClick={e => !isComplete && e.preventDefault()}
          className={`
            flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-medium transition-all
            ${isComplete
              ? "bg-primary text-white hover:bg-primary/90 cursor-pointer"
              : "bg-text-secondary/10 text-text-secondary/50 cursor-not-allowed"
            }
          `}
        >
          Proceed to Checkout
          <ArrowRight className="h-4 w-4" />
        </Link>

        <Link
          href={`/learner/tutors/${tutorId}`}
          className="block text-center rounded-lg px-4 py-3 font-medium text-text-primary border border-border hover:bg-surface-bg transition-colors"
        >
          Cancel
        </Link>
      </div>

      {/* Completion Status */}
      {!isComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-3 rounded-lg bg-warning/5 border border-warning/20"
        >
          <p className="text-xs text-text-secondary">
            Please select a date, time, and duration to continue
          </p>
        </motion.div>
      )}

      {isComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3 rounded-lg bg-success/5 border border-success/20"
        >
          <p className="text-xs font-medium text-success">
            Ready to proceed!
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
