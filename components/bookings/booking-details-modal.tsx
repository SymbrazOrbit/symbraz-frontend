"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Mail, Phone, Download } from "lucide-react";
import type { BookingWithTutor } from "@/types/booking-dashboard";
import { StatusBadge } from "./booking-card-status-badge";

interface BookingDetailsModalProps {
  booking: BookingWithTutor | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BookingDetailsModal({
  booking,
  isOpen,
  onClose,
}: BookingDetailsModalProps) {
  if (!booking) return null;

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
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
            className="bg-surface-card rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-text-primary">
                  Session Details
                </h2>
                <StatusBadge status={booking.status} />
              </div>
              <button
                onClick={onClose}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Tutor Info */}
              <div>
                <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-3">
                  Tutor
                </p>
                <div className="flex gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-bold text-primary">
                      {booking.tutorAvatar}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">
                      {booking.tutorName}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {booking.tutorHeadline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Session Details */}
              <div className="p-4 rounded-lg bg-surface-bg space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-1">
                    Date & Time
                  </p>
                  <p className="font-medium text-text-primary">
                    {formatDate(booking.date)} at{" "}
                    {formatTime(booking.time)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-1">
                    Duration
                  </p>
                  <p className="font-medium text-text-primary">
                    {booking.duration} minutes
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-1">
                    Total Cost
                  </p>
                  <p className="font-medium text-text-primary">
                    ${booking.totalCost.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Cancellation Info */}
              {booking.status === "cancelled" && (
                <div className="p-4 rounded-lg bg-error/5 border border-error/20">
                  <p className="text-sm font-medium text-error mb-1">
                    Session Cancelled
                  </p>
                  <p className="text-xs text-text-secondary">
                    Cancelled by {booking.cancelledBy} on{" "}
                    {booking.cancelledAt
                      ? new Date(booking.cancelledAt).toLocaleDateString()
                      : "N/A"}
                  </p>
                  {booking.refundStatus && (
                    <p className="text-xs text-text-secondary mt-2">
                      Refund status: {booking.refundStatus}
                    </p>
                  )}
                </div>
              )}

              {/* Rating Info */}
              {booking.rating && (
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm font-medium text-text-primary mb-2">
                    Your Review
                  </p>
                  <div className="mb-2">
                    <span className="text-lg">
                      {"★".repeat(booking.rating.stars)}
                      {"☆".repeat(5 - booking.rating.stars)}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    {booking.rating.review}
                  </p>
                </div>
              )}

              {/* Action Links */}
              <div className="space-y-2 pt-4 border-t border-border">
                <Link
                  href={`/learner/tutors/${booking.tutorId}`}
                  className="block w-full text-center text-primary text-sm font-medium hover:underline"
                >
                  View Tutor Profile
                </Link>
                <button
                  onClick={onClose}
                  className="w-full bg-surface-bg text-text-primary py-2 rounded-lg hover:bg-surface-bg/80 transition-colors text-sm font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
