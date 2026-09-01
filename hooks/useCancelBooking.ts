"use client";

import { useCallback, useState } from "react";
import type { BookingWithTutor } from "@/types/booking-dashboard";
import { canCancelBooking, getRefundAmount } from "@/lib/mock-data/bookings";

export function useCancelBooking() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cancelBooking = useCallback(
    async (booking: BookingWithTutor): Promise<boolean> => {
      setIsProcessing(true);
      setError(null);

      try {
        // Check if cancellation is allowed
        if (!canCancelBooking(booking)) {
          setError("Cancellation is not allowed. Session is too close.");
          setIsProcessing(false);
          return false;
        }

        // Simulate API call (2 second delay)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock success (95% success rate)
        if (Math.random() > 0.05) {
          setIsProcessing(false);
          return true;
        } else {
          setError("Failed to cancel booking. Please try again.");
          setIsProcessing(false);
          return false;
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "An error occurred while cancelling"
        );
        setIsProcessing(false);
        return false;
      }
    },
    []
  );

  const getRefund = useCallback((booking: BookingWithTutor): number => {
    return getRefundAmount(booking);
  }, []);

  const getCancellationDeadlineText = useCallback((booking: BookingWithTutor): string => {
    const now = new Date();
    const deadline = new Date(booking.cancellationDeadline);
    const hoursRemaining = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60));

    if (hoursRemaining > 24) {
      const daysRemaining = Math.ceil(hoursRemaining / 24);
      return `${daysRemaining} day${daysRemaining !== 1 ? "s" : ""} remaining`;
    } else if (hoursRemaining > 0) {
      return `${hoursRemaining} hour${hoursRemaining !== 1 ? "s" : ""} remaining`;
    } else {
      return "Cancellation deadline passed";
    }
  }, []);

  return {
    cancelBooking,
    getRefund,
    getCancellationDeadlineText,
    isProcessing,
    error,
    setError,
  };
}
