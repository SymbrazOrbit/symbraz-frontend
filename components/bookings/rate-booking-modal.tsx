"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Loader, Star } from "lucide-react";
import { useState } from "react";
import type { BookingWithTutor, Rating } from "@/types/booking-dashboard";
import { useRateBooking } from "@/hooks/useRateBooking";

interface RateBookingModalProps {
  booking: BookingWithTutor | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
}

export function RateBookingModal({
  booking,
  isOpen,
  onClose,
  onConfirm,
}: RateBookingModalProps) {
  const { submitRating, isSubmitting, error, setError } = useRateBooking();
  const [stars, setStars] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [review, setReview] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  if (!booking) return null;

  const handleSubmit = async () => {
    const rating: Rating = {
      stars,
      review,
      submittedAt: new Date().toISOString(),
    };

    const success = await submitRating(rating);
    if (success) {
      setIsSuccess(true);
      setTimeout(() => {
        onConfirm?.();
        onClose();
        setStars(5);
        setReview("");
        setIsSuccess(false);
      }, 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            onClick={e => e.stopPropagation()}
            className="bg-surface-card rounded-lg max-w-md w-full"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-text-primary">
                  Rate Your Session
                </h2>
                <p className="text-sm text-text-secondary mt-1">
                  with {booking.tutorName}
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {!isSuccess && (
                <>
                  {/* Star Rating */}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-3">
                      How would you rate this session?
                    </label>
                    <div className="flex gap-2 justify-center">
                      {[1, 2, 3, 4, 5].map(value => (
                        <motion.button
                          key={value}
                          onClick={() => setStars(value as 1 | 2 | 3 | 4 | 5)}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="transition-colors"
                        >
                          <Star
                            className={`h-8 w-8 ${
                              value <= stars
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-text-secondary/30"
                            }`}
                          />
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Write Your Review
                    </label>
                    <textarea
                      value={review}
                      onChange={e => {
                        setReview(e.target.value);
                        setError(null);
                      }}
                      placeholder="Tell us about your experience with this tutor..."
                      className="w-full px-3 py-2 rounded-lg border-2 border-border bg-surface-bg text-text-primary placeholder-text-secondary/50 focus:border-primary focus:outline-none transition-all resize-none h-28"
                    />
                    <p className="text-xs text-text-secondary mt-1">
                      {review.length} characters (minimum 10)
                    </p>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 rounded-lg bg-error/5 border border-error/20"
                    >
                      <p className="text-xs text-error">{error}</p>
                    </motion.div>
                  )}

                  {/* Help Text */}
                  <div className="p-3 rounded-lg bg-primary/5">
                    <p className="text-xs text-text-secondary">
                      Your feedback helps other learners find great tutors and helps tutors improve their teaching.
                    </p>
                  </div>
                </>
              )}

              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                    className="mb-4 text-4xl"
                  >
                    ✓
                  </motion.div>
                  <p className="font-semibold text-text-primary mb-2">
                    Thank You!
                  </p>
                  <p className="text-sm text-text-secondary">
                    Your rating has been submitted
                  </p>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border space-y-2">
              {!isSuccess && (
                <>
                  <button
                    onClick={handleSubmit}
                    disabled={review.length < 10 || isSubmitting}
                    className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                      review.length >= 10 && !isSubmitting
                        ? "bg-primary text-white hover:bg-primary/90"
                        : "bg-text-secondary/10 text-text-secondary/50 cursor-not-allowed"
                    }`}
                  >
                    {isSubmitting && (
                      <Loader className="h-4 w-4 animate-spin" />
                    )}
                    {isSubmitting ? "Submitting..." : "Submit Rating"}
                  </button>

                  <button
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-lg font-medium border border-border text-text-primary hover:bg-surface-bg transition-colors"
                  >
                    Cancel
                  </button>
                </>
              )}

              {isSuccess && (
                <button
                  onClick={() => {
                    onClose();
                    setStars(5);
                    setReview("");
                    setIsSuccess(false);
                  }}
                  className="w-full py-3 rounded-lg font-medium bg-surface-bg text-text-primary hover:bg-surface-bg/80 transition-colors"
                >
                  Close
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
