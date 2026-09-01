"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader } from "lucide-react";
import type { BookingDetails } from "@/types/payment";

interface ConfirmationStateProps {
  state: "loading" | "success" | "error";
  booking?: BookingDetails;
  errorMessage?: string;
  onRetry?: () => void;
}

export function ConfirmationState({
  state,
  booking,
  errorMessage,
  onRetry,
}: ConfirmationStateProps) {
  if (state === "loading") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className="bg-surface-card rounded-lg p-8 text-center space-y-4 max-w-md"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto"
          >
            <Loader className="w-full h-full text-primary" />
          </motion.div>

          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              Processing Payment
            </h3>
            <p className="text-sm text-text-secondary mt-2">
              Please don&apos;t close this window while we process your payment
            </p>
          </div>

          <motion.div
            animate={{ width: ["0%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="h-1 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    );
  }

  if (state === "success" && booking) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="bg-surface-card rounded-lg p-8 text-center space-y-6 max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            <CheckCircle2 className="w-16 h-16 text-success mx-auto" />
          </motion.div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-text-primary">
              Payment Successful!
            </h3>
            <p className="text-sm text-text-secondary">
              Your session with {booking.tutorName} has been booked
            </p>
          </div>

          {/* Booking Summary */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-4 rounded-lg bg-surface-bg border border-border text-left space-y-2"
          >
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Date & Time</span>
              <span className="font-medium text-text-primary">
                {new Date(booking.date).toLocaleDateString()} at{" "}
                {booking.time}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Duration</span>
              <span className="font-medium text-text-primary">
                {booking.duration} minutes
              </span>
            </div>
            <div className="flex justify-between text-sm font-medium pt-2 border-t border-border">
              <span className="text-text-secondary">Amount Paid</span>
              <span className="text-success">${booking.totalCost.toFixed(2)}</span>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="p-4 rounded-lg bg-primary/5 border border-primary/20 text-left"
          >
            <p className="text-sm font-medium text-text-primary mb-2">
              Next Steps
            </p>
            <ul className="text-xs text-text-secondary space-y-1">
              <li>✓ Session added to your calendar</li>
              <li>✓ Confirmation email sent to your inbox</li>
              <li>✓ Tutor will confirm shortly</li>
            </ul>
          </motion.div>

          {/* Action Button */}
          <Link
            href="/learner/bookings"
            className="block w-full bg-primary text-white font-medium py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Go to My Bookings
          </Link>
        </motion.div>
      </motion.div>
    );
  }

  if (state === "error") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="bg-surface-card rounded-lg p-8 text-center space-y-6 max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <AlertCircle className="w-16 h-16 text-error mx-auto" />
          </motion.div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-text-primary">
              Payment Failed
            </h3>
            <p className="text-sm text-text-secondary">
              {errorMessage ||
                "We couldn't process your payment. Please try again."}
            </p>
          </div>

          {/* Error Details */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-4 rounded-lg bg-error/5 border border-error/20 text-left"
          >
            <p className="text-xs text-error font-medium mb-2">
              Possible reasons:
            </p>
            <ul className="text-xs text-text-secondary space-y-1">
              <li>• Insufficient funds</li>
              <li>• Card declined by issuer</li>
              <li>• Network connection issue</li>
            </ul>
          </motion.div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onRetry}
              className="w-full bg-primary text-white font-medium py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Try Another Payment Method
            </motion.button>

            <Link
              href="/learner/booking"
              className="block text-center text-sm text-primary hover:underline"
            >
              Back to booking
            </Link>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return null;
}
