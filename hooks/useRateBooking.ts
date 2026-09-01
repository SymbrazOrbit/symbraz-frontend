"use client";

import { useCallback, useState } from "react";
import type { Rating } from "@/types/booking-dashboard";

export function useRateBooking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitRating = useCallback(
    async (rating: Rating): Promise<boolean> => {
      setIsSubmitting(true);
      setError(null);

      try {
        // Validate
        if (rating.stars < 1 || rating.stars > 5) {
          setError("Please select a rating between 1 and 5");
          setIsSubmitting(false);
          return false;
        }

        if (!rating.review || rating.review.trim().length < 10) {
          setError("Please write at least 10 characters in your review");
          setIsSubmitting(false);
          return false;
        }

        // Simulate API call (1.5 second delay)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock success (98% success rate)
        if (Math.random() > 0.02) {
          setIsSubmitting(false);
          return true;
        } else {
          setError("Failed to submit rating. Please try again.");
          setIsSubmitting(false);
          return false;
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "An error occurred while submitting rating"
        );
        setIsSubmitting(false);
        return false;
      }
    },
    []
  );

  return {
    submitRating,
    isSubmitting,
    error,
    setError,
  };
}
