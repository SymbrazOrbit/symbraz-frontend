"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, X, Loader } from "lucide-react";
import { useState } from "react";
import type { Booking } from "@/types/booking";
import { useCancelBooking } from "@/hooks/useCancelBooking";
import { canCancelBooking } from "@/lib/booking-utils";

interface CancelBookingModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
}

export default function CancelBookingModal({
  booking,
  isOpen,
  onClose,
  onConfirm,
}: CancelBookingModalProps) {
  const { cancelBooking, isProcessing, error } = useCancelBooking();
  const [confirmed, setConfirmed] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!booking) return null;

  const canCancel = canCancelBooking(booking.status);

  const handleCancel = async () => {
    if (!confirmed) return;

    try {
      await cancelBooking({ bookingId: booking.id });
      setIsSuccess(true);
      setTimeout(() => {
        onConfirm?.();
        onClose();
        setConfirmed(false);
        setIsSuccess(false);
      }, 2000);
    } catch {
      // error is already surfaced via the hook's `error` value
    }
  };

  const formatDate = (iso: string): string => {
    return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const formatTime = (iso: string): string => {
    return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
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
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-card rounded-lg max-w-md w-full"
          >
            <div className="p-6 border-b border-border flex items-start justify-between">
              <h2 className="text-lg font-bold text-text-primary">Cancel Session</h2>
              <button
                onClick={onClose}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {!isSuccess && !canCancel && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 rounded-lg bg-error/5 border border-error/20 flex gap-3"
                >
                  <AlertCircle className="h-5 w-5 text-error shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-error text-sm">Cannot Cancel</p>
                    <p className="text-xs text-text-secondary mt-1">
                      This booking is no longer in a state that allows cancellation.
                    </p>
                  </div>
                </motion.div>
              )}

              {!isSuccess && canCancel && (
                <>
                  <div className="p-4 rounded-lg bg-surface-bg">
                    <p className="text-sm font-medium text-text-primary mb-2">
                      {booking.tutorUser.displayName}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {formatDate(booking.scheduledStartAt)} at {formatTime(booking.scheduledStartAt)}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                    <p className="text-xs font-medium text-success mb-1">Refund Amount</p>
                    <p className="text-lg font-bold text-success">
                      {booking.currency} {booking.price}
                    </p>
                    <p className="text-xs text-text-secondary mt-2">
                      Full refund back to your wallet balance
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-surface-bg">
                    <p className="text-xs font-medium text-text-primary mb-2">
                      Cancellation Policy
                    </p>
                    <ul className="text-xs text-text-secondary space-y-1">
                      <li>&bull; Refund is returned to your wallet immediately</li>
                      <li>&bull; The tutor will be notified</li>
                      <li>&bull; Cannot undo after confirmation</li>
                    </ul>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border-2 border-border hover:border-error/50 transition-all">
                    <input
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => setConfirmed(e.target.checked)}
                      className="w-4 h-4 rounded border-border mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        I understand the cancellation terms
                      </p>
                      <p className="text-xs text-text-secondary mt-0.5">
                        This action cannot be undone
                      </p>
                    </div>
                  </label>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      role="alert"
                      aria-live="assertive"
                      className="p-3 rounded-lg bg-error/5 border border-error/20"
                    >
                      <p className="text-xs text-error">{error}</p>
                    </motion.div>
                  )}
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
                    &#10003;
                  </motion.div>
                  <p className="font-semibold text-text-primary mb-2">Session Cancelled</p>
                  <p className="text-sm text-text-secondary">
                    {booking.currency} {booking.price} was returned to your wallet
                  </p>
                </motion.div>
              )}
            </div>

            <div className="p-6 border-t border-border space-y-2">
              {!isSuccess && (
                <>
                  <button
                    onClick={handleCancel}
                    disabled={!confirmed || isProcessing || !canCancel}
                    className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                      confirmed && canCancel && !isProcessing
                        ? "bg-error text-white hover:bg-error/90"
                        : "bg-text-secondary/10 text-text-secondary/50 cursor-not-allowed"
                    }`}
                  >
                    {isProcessing && <Loader className="h-4 w-4 animate-spin" />}
                    {isProcessing ? "Processing..." : "Confirm Cancellation"}
                  </button>

                  <button
                    onClick={onClose}
                    disabled={isProcessing}
                    className="w-full py-3 rounded-lg font-medium border border-border text-text-primary hover:bg-surface-bg transition-colors"
                  >
                    Keep Session
                  </button>
                </>
              )}

              {isSuccess && (
                <button
                  onClick={() => {
                    onClose();
                    setConfirmed(false);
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