"use client";

import { motion } from "framer-motion";
import { Shield, Clock, User, DollarSign } from "lucide-react";
import type { BookingDetails } from "@/types/payment";

interface OrderSummaryProps {
  booking: BookingDetails;
}

export function OrderSummary({ booking }: OrderSummaryProps) {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeString: string): string => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-lg border border-border bg-surface-card p-6 space-y-6 lg:sticky lg:top-6"
    >
      <h2 className="text-lg font-semibold text-text-primary">Order Summary</h2>

      {/* Tutor Info */}
      <div className="pb-6 border-b border-border">
        <div className="flex gap-4">
          <div className="h-12 w-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-lg font-bold text-primary">
              {booking.tutorName.charAt(0)}
            </span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-text-primary">{booking.tutorName}</p>
            <p className="text-sm text-text-secondary">{booking.tutorHeadline}</p>
          </div>
        </div>
      </div>

      {/* Session Details */}
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-wide text-text-secondary">Date & Time</p>
            <p className="font-medium text-text-primary">
              {formatDate(booking.date)} at {formatTime(booking.time)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-wide text-text-secondary">Duration</p>
            <p className="font-medium text-text-primary">{booking.duration} minutes</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <DollarSign className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-wide text-text-secondary">Rate</p>
            <p className="font-medium text-text-primary">
              ${booking.hourlyRate}/hour
            </p>
          </div>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="py-6 border-t border-b border-border space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">
            ${booking.hourlyRate}/hour × {booking.duration} min
          </span>
          <span className="font-medium text-text-primary">
            ${booking.totalCost.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Escrow Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-4 rounded-lg bg-primary/5 border border-primary/20"
      >
        <div className="flex gap-3">
          <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-medium text-text-primary text-sm">Payment Protected by Escrow</p>
            <p className="text-xs text-text-secondary mt-1">
              Your payment is held securely until you confirm the session is complete. The tutor receives payment only after you verify they delivered the service.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Total */}
      <div className="pt-4">
        <p className="text-sm text-text-secondary mb-1">Total Amount</p>
        <p className="text-4xl font-bold text-primary">
          ${booking.totalCost.toFixed(2)}
        </p>
      </div>

      {/* Security Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center pt-4 border-t border-border"
      >
        <p className="text-xs text-text-secondary">
          🔒 Secure Payment | PCI Compliant | Money-back Guarantee
        </p>
      </motion.div>
    </motion.div>
  );
}
