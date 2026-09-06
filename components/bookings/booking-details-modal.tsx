"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Booking } from "@/types/booking";
import { StatusBadge } from "./booking-card-status-badge";

interface BookingDetailsModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BookingDetailsModal({ booking, isOpen, onClose }: BookingDetailsModalProps) {
  if (!booking) return null;

  const formatDate = (iso: string): string => {
    return new Date(iso).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (iso: string): string => {
    return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  const durationMinutes = Math.round(
    (new Date(booking.scheduledEndAt).getTime() - new Date(booking.scheduledStartAt).getTime()) /
      60000
  );

  const isCancelledLike = ["cancelled", "declined", "no_show", "disputed"].includes(
    booking.status
  );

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
            className="bg-surface-card rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-border flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-text-primary">Session Details</h2>
                <div className="mt-2">
                  <StatusBadge status={booking.status} />
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-3">
                  Tutor
                </p>
                <div className="flex gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
                    {booking.tutorUser.photoUrl ? (
                      <img
                        src={booking.tutorUser.photoUrl}
                        alt={booking.tutorUser.displayName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-bold text-primary">
                        {booking.tutorUser.displayName.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">
                      {booking.tutorUser.displayName}
                    </p>
                    <p className="text-sm text-text-secondary">{booking.serviceListing.title}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-surface-bg space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-1">
                    Date & Time
                  </p>
                  <p className="font-medium text-text-primary">
                    {formatDate(booking.scheduledStartAt)} at {formatTime(booking.scheduledStartAt)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-1">
                    Duration
                  </p>
                  <p className="font-medium text-text-primary">{durationMinutes} minutes</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-1">
                    Total Cost
                  </p>
                  <p className="font-medium text-text-primary">
                    {booking.currency} {booking.price}
                  </p>
                </div>
              </div>

              {isCancelledLike && (
                <div className="p-4 rounded-lg bg-error/5 border border-error/20">
                  <p className="text-sm font-medium text-error mb-1">
                    {booking.status === "declined"
                      ? "Declined by tutor"
                      : booking.status === "no_show"
                        ? "Marked as no-show"
                        : booking.status === "disputed"
                          ? "Under dispute"
                          : "Session Cancelled"}
                  </p>
                  {booking.cancelledAt && (
                    <p className="text-xs text-text-secondary">
                      {new Date(booking.cancelledAt).toLocaleDateString()}
                    </p>
                  )}
                  {booking.cancellationReason && (
                    <p className="text-xs text-text-secondary mt-2">
                      {booking.cancellationReason}
                    </p>
                  )}
                  {booking.status === "cancelled" && (
                    <p className="text-xs text-text-secondary mt-2">
                      A full refund was returned to your wallet.
                    </p>
                  )}
                </div>
              )}

              {booking.status === "completed" && (
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm text-text-secondary">
                    Ratings and reviews aren&apos;t available yet - we&apos;re still building this
                    feature.
                  </p>
                </div>
              )}

              <div className="space-y-2 pt-4 border-t border-border">
                <Link
                  href={`/learner/tutors/${booking.serviceListing.tutorProfileId}`}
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